import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface YouTubeChannel {
  channelId: string;
  title: string;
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
  channelId: string;
  channelName: string;
  publishedAt: string;
  description: string;
  viewCount: string;
  viewCountRaw: string;
  likeCount: string;
}

interface UseYouTubeStatsResult {
  channels: YouTubeChannel[];
  videos: YouTubeVideo[];
  loading: boolean;
  error: string | null;
}

// Channel IDs for official Unstable SMP creators
export const CREATOR_CHANNEL_IDS = {
  SpokeIsHere: 'UCHYoe5LN8R7PIyolN4cP9mg',
  ParrotX2: 'UCq-ng9N9Qi8btW5f6dLVfQw',
  Wemmbu: 'UCNz_k5PdXJI6oZwQ9qCdgAQ',
  FlameFrags: 'UCQ-m4wEwBUNZU7A0qCpW8VA',
};

export function useYouTubeStats(channelIds: string[]): UseYouTubeStatsResult {
  const [channels, setChannels] = useState<YouTubeChannel[]>([]);
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchYouTubeData() {
      if (channelIds.length === 0) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Fetch channel info
        const { data: channelData, error: channelError } = await supabase.functions.invoke('youtube-api', {
          body: { channelIds, action: 'getChannelInfo' },
        });

        if (channelError) {
          throw new Error(channelError.message);
        }

        if (channelData?.channels) {
          setChannels(channelData.channels);
        }

        // Fetch latest videos
        const { data: videoData, error: videoError } = await supabase.functions.invoke('youtube-api', {
          body: { channelIds, action: 'getLatestVideos' },
        });

        if (videoError) {
          throw new Error(videoError.message);
        }

        if (videoData?.videos) {
          setVideos(videoData.videos);
        }

      } catch (err) {
        console.error('Error fetching YouTube data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch YouTube data');
      } finally {
        setLoading(false);
      }
    }

    fetchYouTubeData();
  }, [channelIds.join(',')]);

  return { channels, videos, loading, error };
}

export function formatViewCount(count: string | number): string {
  const num = typeof count === 'string' ? parseInt(count) : count;
  if (num >= 1000000000) {
    return `${(num / 1000000000).toFixed(1)}B`;
  } else if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K`;
  }
  return count.toString();
}
