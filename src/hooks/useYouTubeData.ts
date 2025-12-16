import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface YouTubeChannel {
  channelId: string;
  title: string;
  description: string;
  profileImage: string;
  subscriberCount: string;
  subscriberCountRaw: string;
  viewCount: string;
  videoCount: string;
}

interface YouTubeVideo {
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

export function useYouTubeChannels(channelIds: string[]) {
  return useQuery({
    queryKey: ["youtube-channels", channelIds],
    queryFn: async () => {
      if (!channelIds.length) return [];

      const { data, error } = await supabase.functions.invoke("youtube-api", {
        body: { channelIds, action: "getChannelInfo" },
      });

      if (error) throw error;
      return data.channels as YouTubeChannel[];
    },
    enabled: channelIds.length > 0,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
}

export function useYouTubeVideos(channelIds: string[]) {
  return useQuery({
    queryKey: ["youtube-videos", channelIds],
    queryFn: async () => {
      if (!channelIds.length) return [];

      const { data, error } = await supabase.functions.invoke("youtube-api", {
        body: { channelIds, action: "getLatestVideos" },
      });

      if (error) throw error;
      return data.videos as YouTubeVideo[];
    },
    enabled: channelIds.length > 0,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
}
