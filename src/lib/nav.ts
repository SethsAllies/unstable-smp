import { asset, resolve } from '$app/paths';

type Resolver = (id: string, params?: Record<string, string>) => string;
type AssetResolver = (file: string) => string;

const resolveAny = resolve as unknown as Resolver;
const assetAny = asset as unknown as AssetResolver;

/**
 * Base-path aware link helper. Every internal link in the app goes through
 * this so the anniversary edition works under /test and at the root without
 * edits. `path` is a pathname without a leading slash (e.g. "players").
 */
export function href(path = ''): string {
  const clean = String(path).replace(/^\/+/, '');
  return resolveAny(clean);
}

/** Route-ID based link helper, e.g. hrefRoute('/creator/[username]', { username }). */
export function hrefRoute(routeId: string, params: Record<string, string>): string {
  return resolveAny(routeId, params);
}

/** Base-path aware URL for a file inside /static. */
export function assetUrl(path: string): string {
  return assetAny(path.replace(/^\/+/, ''));
}

/** Strips the configured base path from a pathname for active-link checks. */
export function stripBase(pathname: string, base: string): string {
  if (!base) return pathname;
  if (pathname === base) return '/';
  if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length);
  return pathname;
}
