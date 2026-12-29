# Unstable SMP — 1-Year Anniversary Edition

The official Unstable SMP fan dashboard, rebuilt on **SvelteKit 3 + Svelte 5 + Tailwind CSS 4**.
It serves the whole domain at the root (`/`).

## Repository layout

| Path      | What it is                                                                                  |
| --------- | ------------------------------------------------------------------------------------------- |
| `src/`    | SvelteKit anniversary edition — the live site (`/`, `/players`, `/creators`, …)              |
| `static/` | Static assets (favicon, manifest, robots.txt, images) served from the root                   |
| `legacy/` | Archived original React + Vite dashboard, kept only for reference — no longer built or served |

## Routes

| URL                                   | Page                                        |
| ------------------------------------- | ------------------------------------------- |
| `/`                                   | Home (anniversary hero, wiki, news, polls…) |
| `/players`                            | Player roster                               |
| `/creators`                           | Creator directory                           |
| `/creator/[username]`                 | Creator profile                             |
| `/creator/[username]/[social]`        | 302 redirect to the creator's social link   |
| `/events`                             | Events and countdowns                       |
| `/login`                              | Sign in / sign up                           |
| `/reset-password`                     | Password reset                              |
| `/admin`                              | Admin panel (admin role required)           |
| `/sitemap.xml`                        | Generated sitemap                           |

Links that still point at the old preview path (`/test`, `/test/players`, …) are
permanently redirected (308) to the matching root path by `src/hooks.server.ts`.

## Feature overview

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
npm run dev      # SvelteKit dev server on http://localhost:8080/
npm run check    # svelte-check (types + Svelte diagnostics)
npm run build    # production build (adapter-vercel -> .vercel/output)
```

Environment variables live in `.env` (publishable Supabase URL/anon key) and are supplied
by the Vercel project in production. The publishable Supabase key is intentionally public;
never add a service-role key to client code.

## Data model compatibility

The site reads and writes the same Supabase tables the original dashboard used
(`players`, `events`, `news_articles`, `polls`, `poll_options`, `poll_votes`,
`changelog_entries`, `wiki_articles`, `lore_timeline`, `fan_art`, `site_content`,
`user_roles`). Admin writes are protected by the existing row-level security policies
and the `has_role(auth.uid(), 'admin')` check. See `docs/MIGRATION.md` for details.

## Accounts

- Sign in / sign up: `/login` (email + password)
- Reset password: `/reset-password`
- Admin access is granted through the `user_roles` table (`role = 'admin'`).
