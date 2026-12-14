export class YouTubeApiError extends Error {
  constructor(public status: number, public reason: string, message: string) {
    super(message);
  }
}

// Never include URLs or raw provider messages: they can contain the API key.
export async function requestYouTube(url: string, fetcher: typeof fetch = fetch) {
  let response: Response;
  try {
    response = await fetcher(url, { signal: AbortSignal.timeout(15000) });
  } catch {
    throw new YouTubeApiError(503, 'YOUTUBE_UNAVAILABLE', 'YouTube is temporarily unreachable. Please try again later.');
  }
  let data;
  try {
    data = await response.json();
  } catch {
    throw new YouTubeApiError(502, 'YOUTUBE_INVALID_RESPONSE', 'YouTube returned an unreadable response. Please try again later.');
  }
  if (!response.ok || data.error) {
    const reasons = [
      ...(data.error?.errors ?? []).map((item: { reason?: string }) => item.reason),
      ...(data.error?.details ?? []).map((item: { reason?: string }) => item.reason),
    ];
    const quota = reasons.some((reason) => ['quotaExceeded', 'dailyLimitExceeded', 'rateLimitExceeded'].includes(reason));
    const denied = response.status === 403 || reasons.some((reason) => ['ACCESS_DENIED', 'SERVICE_DISABLED', 'API_KEY_SERVICE_BLOCKED', 'API_KEY_HTTP_REFERRER_BLOCKED', 'API_KEY_IP_ADDRESS_BLOCKED', 'API_KEY_INVALID'].includes(reason));
    throw new YouTubeApiError(
      quota ? 429 : denied ? 503 : 502,
      quota ? 'YOUTUBE_QUOTA_EXCEEDED' : denied ? 'YOUTUBE_ACCESS_DENIED' : 'YOUTUBE_REQUEST_FAILED',
      quota ? 'YouTube request quota is exhausted. Live data will return when the quota resets.' :
      denied ? 'YouTube access is blocked. The site owner needs to enable YouTube Data API v3 and check the server API key permissions in Google Cloud.' :
      'YouTube could not complete this request. Please try again later.',
    );
  }
  return data;
}
