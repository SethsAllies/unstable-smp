# Unstable SMP — 1-Year Anniversary Edition

The SvelteKit rebuild of the Unstable SMP fan dashboard, plus the untouched legacy React
dashboard that currently serves the public website.

## Repository layout

| Path      | What it is                                                                                  |
| --------- | ------------------------------------------------------------------------------------------- |
| `src/`    | SvelteKit 3 + Svelte 5 + Tailwind CSS 4 anniversary edition (this is the active codebase)   |
| `legacy/` | Original React + Vite dashboard, preserved and still served at the root of the domain       |
| `static/` | Static assets for the anniversary edition (served under `/test/...`)                         |
| `scripts/build.mjs` | Production build that compiles both apps into a single Vercel Build Output          |

## How the domain is routed

While the anniversary edition is under review it lives at **`/test`** on the existing domains;
the root (`/`) keeps serving the legacy React dashboard untouched.

| URL                    | Served by                                   |
| ---------------------- | ------------------------------------------- |
| `/`, `/players`, …     | Legacy React dashboard (`legacy/`)          |
| `/test/`               | Anniversary edition home                    |
| `/test/players`        | Roster                                      |
| `/test/creators`       | Creator directory                           |
| `/test/creator/…`      | Creator profile and social redirects        |
| `/test/events`         | Events and countdowns                       |
| `/test/login`          | Sign in / sign up                           |
| `/test/reset-password` | Password reset                              |
| `/test/admin`          | Admin panel (website content, changelog, wiki, polls, news, players) |

`vite.config.ts` sets the SvelteKit `paths.base` from `PUBLIC_BASE_PATH` (default `/test`).
`scripts/build.mjs` builds both apps and merges them into one `.vercel/output`: the legacy
build is copied to `_legacy/` and root routes are rewritten to it, while `/test/*` reaches
the SvelteKit catch-all serverless function.

## Feature overview (anniversary edition)

- Rebuilt dark/light design system ("glitch anniversary": ink-black surfaces, acid-lime
  primary, pixel display type, CRT scanline hero)
- Players directory and profile pages; creators directory with live YouTube stats and
  creator profiles with social link redirects (`/creator/<username>/youtube|twitch|…`)
- Events page with countdowns and past-event archive
- Wiki explorer with search, categories, embedded articles and admin refresh
- Community polls with authenticated voting
- News, changelog, lore timeline, fan-art gallery, live streams, Discord banner
- Email/password authentication (Supabase) with password reset
- Admin panel: editable website content (key/value), AI wiki refresh trigger, changelog,
  wiki articles, polls, news and players CRUD

## Development

```sh
npm install
npm run dev          # SvelteKit dev server on http://localhost:8080/test/
npm run check        # svelte-check (types + Svelte diagnostics)
npm run build        # production build (SvelteKit + legacy merge into .vercel/output)
npm run build:sveltekit  # SvelteKit production build only
```

Environment variables live in `.env` (publishable Supabase URL/anon key) and are supplied
by the Vercel project in production (`.env.development.local` locally). The publishable
Supabase key is intentionally public; never add a service-role key to client code.

## Legacy app

`legacy/` is the original React + TypeScript + Vite + shadcn/ui dashboard, kept byte-for-byte
so production behavior does not change. It still builds independently:

```sh
npm --prefix legacy ci
npm --prefix legacy run build
npm --prefix legacy run dev
```

Its routing, auth flows and Supabase usage are documented in `docs/MIGRATION.md`.

## Accounts

- Sign in / sign up: `/test/login` (email + password)
- Reset password: `/test/reset-password`
- Admin access is granted through the `user_roles` table (`role = 'admin'`).
