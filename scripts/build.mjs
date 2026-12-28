#!/usr/bin/env node
/**
 * Production build for the anniversary edition.
 *
 * Produces one Vercel Build Output (.vercel/output) that serves:
 *   - the untouched legacy React dashboard at the root of the domain, and
 *   - the SvelteKit anniversary edition under the configured base path (/test).
 *
 * This lets the new site be reviewed at https://<existing-domain>/test while
 * the public production website keeps behaving exactly as before. Once the
 * migration is approved, set PUBLIC_BASE_PATH to "" (or "/") and remove the
 * legacy merge step.
 */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const basePath = process.env.PUBLIC_BASE_PATH ?? '/test';

/**
 * @param {string} command
 * @param {string[]} args
 * @param {{ cwd?: string, env?: Record<string, string | undefined> }} [options]
 */
function run(command, args, options = {}) {
  console.log(`\n[build] $ ${command} ${args.join(' ')}`);
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    cwd: options.cwd ?? root,
    env: { ...process.env, ...options.env }
  });
  if (result.status !== 0) {
    console.error(`[build] Command failed with exit code ${result.status}`);
    process.exit(result.status ?? 1);
  }
}

// 1. SvelteKit production build (adapter-vercel writes .vercel/output).
console.log(`[build] Building SvelteKit anniversary edition (base path: ${basePath || '/'})`);
run('npx', ['vite', 'build'], { env: { PUBLIC_BASE_PATH: basePath } });

if (basePath !== '/test') {
  console.log('[build] Base path is not /test — skipping the legacy root merge.');
  process.exit(0);
}

// 2. Legacy React dashboard, preserved untouched in legacy/.
const legacyDir = path.join(root, 'legacy');
const legacyViteBin = path.join(legacyDir, 'node_modules', '.bin', 'vite');

if (!existsSync(legacyViteBin)) {
  console.log('[build] Installing legacy app dependencies for the root dashboard…');
  run('npm', ['ci', '--no-audit', '--no-fund', '--prefix', 'legacy']);
}

console.log('[build] Building legacy dashboard for the root of the domain');
run('npm', ['--prefix', 'legacy', 'run', 'build']);

// 3. Merge the legacy build into the Vercel Build Output.
const legacyDist = path.join(legacyDir, 'dist');
const outputDir = path.join(root, '.vercel', 'output');
const staticDir = path.join(outputDir, 'static');
const configFile = path.join(outputDir, 'config.json');

if (!existsSync(path.join(legacyDist, 'index.html'))) {
  console.error('[build] Legacy build did not produce legacy/dist/index.html');
  process.exit(1);
}
if (!existsSync(configFile)) {
  console.error('[build] SvelteKit adapter did not produce .vercel/output/config.json');
  process.exit(1);
}

cpSync(legacyDist, path.join(staticDir, '_legacy'), { recursive: true });

// Vercel serves every entry in functions/ by its own path during the filesystem
// phase, before any routes below run. The adapter creates per-page aliases
// (players.func, admin.func, index.func, ...) pointing at the same server
// bundle; left in place they would answer /players, /admin, / ... with a 404
// from the base-bound app instead of the legacy site. Keep only the catch-all.
const functionsDir = path.join(outputDir, 'functions');
for (const entry of readdirSync(functionsDir)) {
  if (entry !== '![-]') {
    rmSync(path.join(functionsDir, entry), { recursive: true, force: true });
  }
}

const config = JSON.parse(readFileSync(configFile, 'utf-8'));

/** @type {Array<Record<string, unknown>>} */
const routes = config.routes;

// SvelteKit's adapter emits one route per page using the app's own paths (no
// base prefix), e.g. ^/players -> /players. Those routes only work when the
// app owns the domain root, and at /test they would shadow the legacy site's
// own /players, /login, /admin, ... pages. Replace them all with a single
// /test-prefixed route to the adapter's catch-all serverless function, which
// serves every anniversary page (and strips the base path internally).
const catchallRoute = routes.find(
  (route) => typeof route.dest === 'string' && route.dest.startsWith('/![-]/')
);
const firstDestinationRoute = routes.findIndex((route) => typeof route.dest === 'string');

if (!catchallRoute || firstDestinationRoute === -1) {
  console.error('[build] Could not find the SvelteKit catch-all function in config.json');
  process.exit(1);
}

const catchallDest = catchallRoute.dest;
const platformRoutes = routes.slice(0, firstDestinationRoute);

const mergedRoutes = [
  // Legacy Vite assets and public files referenced from the root.
  { src: '^/assets/(.*)$', dest: '/_legacy/assets/$1' },
  { src: '^/fonts/(.*)$', dest: '/_legacy/fonts/$1' },
  { src: '^/(favicon\\.ico|manifest\\.json|robots\\.txt|placeholder\\.svg)$', dest: '/_legacy/$1' },
  // Anniversary edition: only /test (with or without trailing path) reaches SvelteKit.
  { src: '^/test(?:/.*)?$', dest: catchallDest },
  // Everything else is the legacy React SPA at the root of the domain.
  { src: '/.*', dest: '/_legacy/index.html' }
];

config.routes = [...platformRoutes, ...mergedRoutes];
writeFileSync(configFile, JSON.stringify(config, null, '\t'));

console.log('[build] Merged output:');
console.log('[build]   /            -> legacy React dashboard (root)');
console.log('[build]   /test/*      -> SvelteKit anniversary edition');
