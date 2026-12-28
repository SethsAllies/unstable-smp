import { useState, useCallback } from "react";
import { invokeYouTube } from "@/lib/youtube";
import { LiveVideoPreview, VideoPreviewSkeleton } from "@/components/LiveVideoPreview";
import { Button } from "@/components/ui/button";
import { ChevronDown, Loader2, Film } from "lucide-react";
import type { YouTubeVideo } from "@/hooks/useYouTubeStats";

interface MoreVideosProps {
  initialVideos: YouTubeVideo[];
  channelIds: string[];
}

export function MoreVideos({ initialVideos, channelIds }: MoreVideosProps) {
  const [extraVideos, setExtraVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMore = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await invokeYouTube({
          channelIds,
          action: "getMoreVideos",
          maxResults: 10,
          page: loaded ? page + 1 : 1,
      });

      if (data?.videos) {
        // Filter out videos already shown
        const existingIds = new Set([
          ...initialVideos.map((v) => v.videoId),
          ...extraVideos.map((v) => v.videoId),
        ]);
        const newVideos = data.videos.filter(
          (v: YouTubeVideo) => !existingIds.has(v.videoId)
        );
        setExtraVideos((prev) => [...prev, ...newVideos]);
        setHasMore(newVideos.length >= 5);
        setPage((p) => p + 1);
      } else {
        setHasMore(false);
      }
      setLoaded(true);
    } catch (err) {
      console.error("Failed to load more videos:", err);
      setError(err instanceof Error ? err.message : 'YouTube data is unavailable.');
    } finally {
      setLoading(false);
    }
  }, [channelIds, initialVideos, extraVideos, page, loaded]);

  return (
    <div className="mt-6">
      {error && <p role="alert" className="text-sm text-destructive mb-4 text-center">{error}</p>}
      {extraVideos.length > 0 && (
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4">
          {extraVideos.map((video) => (
            <LiveVideoPreview key={video.videoId} video={video} />
          ))}
        </div>
      )}

      {loading && (
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <VideoPreviewSkeleton key={i} />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="text-center">
          <Button
            variant="outline"
            onClick={loadMore}
            disabled={loading}
            className="gap-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Film className="w-4 h-4" />
            )}
            {loaded ? "Load More Videos" : "More Videos"}
            {!loading && <ChevronDown className="w-4 h-4" />}
          </Button>
        </div>
      )}
    </div>
  );
}
