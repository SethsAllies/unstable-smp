# Anniversary edition migration notes

## Status: live at the root

The SvelteKit anniversary edition replaced the legacy React dashboard and now serves the
root of the domain. The legacy app is archived in `legacy/` for reference and is no longer
built or deployed.

## What changed

- The site was rebuilt on **SvelteKit 3 + Svelte 5 + Tailwind CSS 4** (`src/`).
- `vite.config.ts` sets SvelteKit's base path to the domain root. `npm run build` runs
  `vite build` and `@sveltejs/adapter-vercel` writes one `.vercel/output` for the whole app.
- Links shared from the `/test` preview are permanently redirected (308) to the matching
  root path in `src/hooks.server.ts`, so `/test/players` → `/players` and `/test` → `/`.
- `/sitemap.xml` is generated dynamically from the public routes and creator profiles.
- Each page sets a canonical URL and `og:url` from the request origin.

## URL map (all preserved from the legacy app)

| Path        | Page                                                    |
| ----------- | ------------------------------------------------------- |
| `/`         | Home (anniversary hero, polls, countdowns, news, wiki…) |
| `/players`  | Player roster                                           |
| `/creators` | Creator directory                                       |
| `/creator/:username` | Creator profile                               |
| `/creator/:username/:social` | 302 redirect to the creator's social link   |
| `/events`   | Events and countdowns                                   |
| `/login`    | Sign in / sign up                                       |
| `/reset-password` | Request password reset link                       |
| `/admin`    | Admin panel (admin role required)                       |
| `/sitemap.xml` | Generated sitemap                                    |

Auth redirects (`emailRedirectTo`, password reset) use `${origin}/` and
`${origin}/reset-password`, matching what the legacy app sent to Supabase.

## Data model compatibility

The anniversary edition reads and writes the **same Supabase tables** as the legacy app
(`players`, `events`, `news_articles`, `polls`, `poll_options`, `poll_votes`,
`changelog_entries`, `wiki_articles`, `lore_timeline`, `fan_art`, `site_content`,
`user_roles`). No destructive schema changes were made; see `supabase/` for migrations.
New admin writes are protected by the existing row-level security policies and the
`has_role(auth.uid(), 'admin')` check.

## Legacy archive

`legacy/` holds the original React + TypeScript + Vite + shadcn/ui dashboard byte-for-byte.
It can still be built manually (`npm --prefix legacy ci && npm --prefix legacy run build`)
but it is not part of the production build and can be deleted once the new site has been
verified in production.
