import { expect, test } from 'bun:test';
import { requestYouTube } from './request';

const respond = (body: unknown, status = 200) =>
  (async () => new Response(JSON.stringify(body), { status })) as typeof fetch;

test('Google ACCESS_DENIED is a failure, not empty successful data', async () => {
  const fetcher = respond({ error: { details: [{ reason: 'ACCESS_DENIED' }] } }, 403);
  await expect(requestYouTube('https://example.test', fetcher)).rejects.toMatchObject({
    status: 503, reason: 'YOUTUBE_ACCESS_DENIED',
  });
});

test('quota exhaustion is distinguishable from access denial', async () => {
  const fetcher = respond({ error: { errors: [{ reason: 'quotaExceeded' }] } }, 403);
  await expect(requestYouTube('https://example.test', fetcher)).rejects.toMatchObject({
    status: 429, reason: 'YOUTUBE_QUOTA_EXCEEDED',
  });
});

test('successful empty results are allowed when YouTube actually succeeds', async () => {
  await expect(requestYouTube('https://example.test', respond({ items: [] }))).resolves.toEqual({ items: [] });
});

test('successful public channel data is preserved', async () => {
  const body = { items: [{ id: 'channel', statistics: { subscriberCount: '123' } }] };
  await expect(requestYouTube('https://example.test', respond(body))).resolves.toEqual(body);
});

test('provider and network errors never expose secret-bearing URLs', async () => {
  const url = 'https://example.test?key=test-private-value';
  const fetcher = (async () => { throw new Error(url); }) as typeof fetch;
  await expect(requestYouTube(url, fetcher)).rejects.toMatchObject({
    message: 'YouTube is temporarily unreachable. Please try again later.',
  });
  await expect(requestYouTube(url, respond({ error: { message: url } }, 400))).rejects.toMatchObject({
    message: 'YouTube could not complete this request. Please try again later.',
  });
});