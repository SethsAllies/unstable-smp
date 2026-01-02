import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface YouTubeChannel {
  channelId: string;
  title: string;
  customTitle?: string; // Our known name for better matching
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
  viewCount: string;
  viewCountRaw: string;
  likeCount: string;
}

interface UseYouTubeStatsResult {
  channels: YouTubeChannel[];
  videos: YouTubeVideo[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  lastUpdated: Date | null;
}

// Channel IDs for official Unstable SMP creators (verified)
export const CREATOR_CHANNEL_IDS = {
  SpokeIsHere: 'UC7NjXt_TAQOXUoMl3FMjkkg',
  ParrotX2: 'UCLjZNkMy5S00TP8vLKS7sJA',
  Wemmbu: 'UCkzzNLnuM-VsATWC53ehwOQ',
  FlameFrags: 'UC_uo1E0GUbVAxFMmJp4j4VQ',
  Seth: 'UCxkMXxuJHI-5qRVw1vPpCXg', // Dashboard creator - sethsallies
};

// Refresh interval: 5 minutes
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export function useYouTubeStats(channelIds: string[]): UseYouTubeStatsResult {
  const [channels, setChannels] = useState<YouTubeChannel[]>([]);
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchYouTubeData = useCallback(async (isInitial = false) => {
    if (channelIds.length === 0) {
      setLoading(false);
      return;
    }

    try {
      if (isInitial) setLoading(true);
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

      setLastUpdated(new Date());
      console.log('[YouTube Stats] Data refreshed at', new Date().toLocaleTimeString());

    } catch (err) {
      console.error('Error fetching YouTube data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch YouTube data');
    } finally {
      setLoading(false);
    }
  }, [channelIds]);

  const refetch = useCallback(() => {
    fetchYouTubeData(false);
  }, [fetchYouTubeData]);

  useEffect(() => {
    // Initial fetch
    fetchYouTubeData(true);

    // Set up auto-refresh every 5 minutes
    intervalRef.current = setInterval(() => {
      console.log('[YouTube Stats] Auto-refreshing...');
      fetchYouTubeData(false);
    }, REFRESH_INTERVAL_MS);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [fetchYouTubeData]);

  return { channels, videos, loading, error, refetch, lastUpdated };
}

// Helper to find channel by creator name
export function findChannelByName(channels: YouTubeChannel[], creatorName: string): YouTubeChannel | undefined {
  const normalizedName = creatorName.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  return channels.find(channel => {
    // Check customTitle first (most reliable)
    if (channel.customTitle) {
      const normalizedCustom = channel.customTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (normalizedCustom === normalizedName || normalizedName.includes(normalizedCustom) || normalizedCustom.includes(normalizedName)) {
        return true;
      }
    }
    // Fallback to title matching
    const normalizedTitle = channel.title.toLowerCase().replace(/[^a-z0-9]/g, '');
    return normalizedTitle === normalizedName || 
           normalizedName.includes(normalizedTitle) || 
           normalizedTitle.includes(normalizedName);
  });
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
