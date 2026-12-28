# Anniversary edition migration notes

## What changed

- The site was rebuilt on **SvelteKit 3 + Svelte 5 + Tailwind CSS 4** (`src/`).
- The original React + Vite codebase was moved unchanged to `legacy/`.
- The production build (`scripts/build.mjs`) produces one Vercel Build Output that serves:
  - the legacy React dashboard for every path outside `/test`, preserving production behavior;
  - the anniversary edition under `/test`.
- The Vercel project framework preset was changed from Vite to SvelteKit so `vercel build`
  keeps the adapter-generated routing.

## Legacy URL map (unchanged, at the root)

| Legacy path        | Notes                                                    |
| ------------------ | -------------------------------------------------------- |
| `/`                | Dashboard (hero, polls, countdowns, news, wiki, …)       |
| `/players`, `/creators`, `/events`, `/admin` | React Router routes rendered by `index.html`  |
| `/creator/:username`, `/creator/:username/:social` | Legacy creator profile + social redirect |
| `/login`, `/reset-password` | Legacy auth flows                               |
| `/assets/*`, `/fonts/*`, `/favicon.ico`, `/manifest.json`, `/robots.txt` | Legacy static files under `_legacy/` |

The legacy app has no real server: every unknown non-`/test` path falls back to
`_legacy/index.html`. Its Supabase auth redirects keep working because the origin is
unchanged.

## New URL map (under `/test`)

| SvelteKit route                       | Page                                  |
| ------------------------------------- | ------------------------------------- |
| `/test/`                              | Home                                  |
| `/test/players`                       | Roster                                |
| `/test/creators`                      | Creators directory                    |
| `/test/creator/[username]`            | Creator profile                       |
| `/test/creator/[username]/[social]`   | 302 redirect to the creator's social  |
| `/test/events`                        | Events + archive                      |
| `/test/login`                         | Sign in / sign up                     |
| `/test/reset-password`                | Request password reset link           |
| `/test/admin`                         | Admin panel (admin role required)     |

## Data model compatibility

The anniversary edition reads and writes the **same Supabase tables** as the legacy app
(`players`, `events`, `news_articles`, `polls`, `poll_options`, `poll_votes`,
`changelog_entries`, `wiki_articles`, `lore_timeline`, `fan_art`, `site_content`,
`user_roles`). No destructive schema changes were made; see `supabase/` for migrations.
New admin writes are protected by the existing row-level security policies and the
`has_role(auth.uid(), 'admin')` check.

## After the migration is approved

1. Set the `PUBLIC_BASE_PATH` env var to `/` (or empty) on the Vercel project.
2. Update `scripts/build.mjs` to skip the legacy merge (it does automatically when the base
   path is not `/test`).
3. Remove `legacy/` once production has been verified on the new routes.
