import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from './supabase';

/**
 * Browser-side YouTube requests go through the existing public, read-only
 * `youtube-api` Supabase edge function. Failures propagate with an actionable
 * message and never include secret-bearing provider URLs.
 */
export async function invokeYouTube(body: Record<string, unknown>) {
  const { data, error } = await supabase.functions.invoke('youtube-api', { body });

  if (error) {
    if (error instanceof FunctionsHttpError) {
      let details: { error?: string } = {};
      try {
        details = await error.context.json();
      } catch {
        /* Gateway or non-JSON errors fall through to the generic message. */
      }
      throw new Error(details.error || 'YouTube data is unavailable. Please try again later.');
    }
    throw new Error('Unable to connect to YouTube data. Please try again later.');
  }

  if (data?.error) throw new Error(data.error);
  return data;
}

export interface YouTubeChannel {
  channelId: string;
  title: string;
  customTitle?: string;
  description: string;
  profileImage: string;
  subscriberCount: string;
  subscriberCountRaw: string;
  viewCount: string;
  videoCount: string;
}

export interface YouTubeVideo {
  videoId: string;
  title: string;
  thumbnail: string;
  thumbnailFallback?: string;
  channelId: string;
  channelName: string;
  publishedAt: string;
  description: string;
  viewCount?: string;
  viewCountRaw?: string;
  likeCount?: string;
}

export interface LiveStream {
  videoId: string;
  title: string;
  thumbnail: string;
  thumbnailFallback?: string;
  channelId: string;
  channelName: string;
  creatorName: string;
  profileImage: string;
  description: string;
  isLive: boolean;
  isUpcoming?: boolean;
  startedAt?: string;
  scheduledStart?: string;
  concurrentViewers?: string | null;
}
