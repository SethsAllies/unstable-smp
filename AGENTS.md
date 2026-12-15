# Project rules
- Keep YouTube credentials and provider calls in the public read-only youtube-api Cloud function; only public creator data is returned.
- Route every YouTube provider request through youtube-api/request.ts; failures must propagate instead of becoming empty successful results, and errors must not contain secret-bearing URLs.
- Use src/lib/youtube.ts for browser YouTube requests so all displays receive the same safe, actionable failure message.
- Wiki refresh is admin-only via JWT claims plus has_role; fixed-host MediaWiki search and parse feed server-side AI, never arbitrary scraping URLs.
- Wiki refresh only matches existing roster biographies; scores stay unchanged. Source URLs and revision dates remain attached; timeline revision entries never imply story dates.
- AI refresh streams progress as NDJSON, consumes Gateway text once, and invalidates wiki/news/lore/biography queries after saving; failed or ambiguous requests are never replayed automatically.
