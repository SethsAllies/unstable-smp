import { useMemo } from "react";
import { VideoPreview } from "@/components/VideoPreview";
import { useCreators } from "@/hooks/usePlayers";
import { useYouTubeVideos, useYouTubeChannels } from "@/hooks/useYouTubeData";
import { formatDistanceToNow } from "date-fns";

export function LatestVideosSection() {
  const { data: creators } = useCreators();

  // Get YouTube channel IDs for creators
  const channelIds = useMemo(() => {
    return creators
      ?.filter(c => c.youtube_channel_id)
      .map(c => c.youtube_channel_id as string) || [];
  }, [creators]);

  const { data: videos, isLoading } = useYouTubeVideos(channelIds);
  const { data: channels } = useYouTubeChannels(channelIds);

  // Get channel avatar from channels data
  const getChannelAvatar = (channelId: string) => {
    const channel = channels?.find(c => c.channelId === channelId);
    return channel?.profileImage || "";
  };

  if (isLoading) {
    return (
      <section className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center text-lg">▶️</span>
          LATEST VIDEOS
        </h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="glass-card overflow-hidden animate-pulse">
              <div className="aspect-video bg-muted" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-muted rounded" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!videos?.length) {
    return null;
  }

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center text-lg">▶️</span>
        LATEST VIDEOS
      </h2>
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
        {videos.slice(0, 5).map((video) => (
          <VideoPreview
            key={video.videoId}
            title={video.title}
            thumbnail={video.thumbnail}
            channelName={video.channelName}
            channelAvatar={getChannelAvatar(video.channelId)}
            views={video.viewCount || ""}
            date={formatDistanceToNow(new Date(video.publishedAt), { addSuffix: true })}
            url={`https://www.youtube.com/watch?v=${video.videoId}`}
            videoId={video.videoId}
          />
        ))}
      </div>
    </section>
  );
}
