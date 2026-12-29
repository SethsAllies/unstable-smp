import { browser } from '$app/env';
import { CREATOR_CHANNEL_IDS } from './creators';
import { invokeYouTube, type YouTubeChannel, type YouTubeVideo } from './youtube';

const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

/**
 * Shared live YouTube state. Channel statistics and latest videos are fetched
 * independently so a quota failure in one call never hides the other.
 */
class YouTubeStore {
  channels = $state<YouTubeChannel[]>([]);
  videos = $state<YouTubeVideo[]>([]);
  channelsLoading = $state(true);
  videosLoading = $state(true);
  channelsError = $state<string | null>(null);
  videosError = $state<string | null>(null);
  lastUpdated = $state<Date | null>(null);

  #started = false;
  #timer: ReturnType<typeof setInterval> | null = null;
  #channelIds = Object.values(CREATOR_CHANNEL_IDS);

  start() {
    if (!browser || this.#started) return;
    this.#started = true;
    void this.refresh();
    this.#timer = setInterval(() => void this.refresh(), REFRESH_INTERVAL_MS);
  }

  async refresh() {
    await Promise.all([this.refreshChannels(), this.refreshVideos()]);
    this.lastUpdated = new Date();
  }

  async refreshChannels() {
    try {
      const data = await invokeYouTube({ channelIds: this.#channelIds, action: 'getChannelInfo' });
      if (Array.isArray(data?.channels)) {
        this.channels = data.channels;
        this.channelsError = null;
      } else {
        this.channelsError = 'YouTube returned an unexpected channel response.';
      }
    } catch (error) {
      this.channelsError = error instanceof Error ? error.message : 'YouTube channel stats are unavailable.';
    } finally {
      this.channelsLoading = false;
    }
  }

  async refreshVideos() {
    try {
      const data = await invokeYouTube({ channelIds: this.#channelIds, action: 'getLatestVideos' });
      if (Array.isArray(data?.videos)) {
        this.videos = data.videos;
        this.videosError = null;
      } else {
        this.videosError = 'YouTube returned an unexpected video response.';
      }
    } catch (error) {
      this.videosError = error instanceof Error ? error.message : 'YouTube videos are unavailable.';
    } finally {
      this.videosLoading = false;
    }
  }
}

export const youtube = new YouTubeStore();
