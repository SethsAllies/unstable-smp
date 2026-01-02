import { useState } from "react";
import { Play, Eye, Calendar, Loader2 } from "lucide-react";
import { YouTubeVideo } from "@/hooks/useYouTubeStats";

interface LiveVideoPreviewProps {
  video: YouTubeVideo;
}

export function LiveVideoPreview({ video }: LiveVideoPreviewProps) {
  const [showEmbed, setShowEmbed] = useState(false);
  const [imgError, setImgError] = useState(false);
  
  const formattedDate = new Date(video.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Use maxresdefault first, fallback to hqdefault, then to API thumbnail
  const getThumbnailUrl = () => {
    if (imgError && video.thumbnailFallback) {
      return video.thumbnailFallback;
    }
    if (imgError) {
      return `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;
    }
    return video.thumbnail || `https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`;
  };

  return (
    <div className="glass-card-hover overflow-hidden group">
      <div className="relative aspect-video">
        {showEmbed ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={getThumbnailUrl()}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImgError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <button
              onClick={() => setShowEmbed(true)}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-14 h-14 rounded-full bg-destructive/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
            </button>
            {/* View count badge */}
            {video.viewCount && (
              <div className="absolute bottom-2 right-2 px-2 py-1 bg-background/80 backdrop-blur-sm rounded text-xs flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {video.viewCount}
              </div>
            )}
            {/* Channel name badge */}
            <div className="absolute top-2 left-2 px-2 py-1 bg-primary/80 backdrop-blur-sm rounded text-xs font-medium">
              {video.channelName}
            </div>
          </>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-sm font-bold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {video.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-medium text-secondary">{video.channelName}</span>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </div>
        </div>
        
        {showEmbed && (
          <a
            href={`https://www.youtube.com/watch?v=${video.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block w-full py-2 text-center bg-destructive/20 hover:bg-destructive/40 rounded-lg text-sm text-destructive transition-colors"
          >
            Watch Full Video
          </a>
        )}
      </div>
    </div>
  );
}

export function VideoPreviewSkeleton() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="aspect-video bg-muted animate-pulse flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
      <div className="p-4 space-y-2">
        <div className="h-4 bg-muted animate-pulse rounded" />
        <div className="h-3 bg-muted animate-pulse rounded w-2/3" />
      </div>
    </div>
  );
}
