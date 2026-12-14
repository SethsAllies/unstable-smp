# Project rules
- Keep YouTube credentials and provider calls in the public read-only youtube-api Cloud function; only public creator data is returned.
- Route every YouTube provider request through youtube-api/request.ts; failures must propagate instead of becoming empty successful results, and errors must not contain secret-bearing URLs.
- Use src/lib/youtube.ts for browser YouTube requests so all displays receive the same safe, actionable failure message.
