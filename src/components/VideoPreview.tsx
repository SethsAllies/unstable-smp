import { useState } from "react";
import { Play, ExternalLink, X } from "lucide-react";

interface VideoPreviewProps {
  title: string;
  thumbnail: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  date: string;
  url: string;
  videoId?: string;
}

export function VideoPreview({
  title,
  thumbnail,
  channelName,
  channelAvatar,
  views,
  date,
  url,
  videoId,
}: VideoPreviewProps) {
  const [showPreview, setShowPreview] = useState(false);
  
  // Extract video ID from URL if not provided
  const extractedVideoId = videoId || url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/)?.[1];

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (extractedVideoId) {
      setShowPreview(true);
    } else {
      window.open(url, "_blank");
    }
  };

  return (
    <>
      <div
        onClick={handleClick}
        className="glass-card-hover overflow-hidden group cursor-pointer"
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center glow-primary">
              <Play className="w-8 h-8 text-primary-foreground fill-current" />
            </div>
          </div>
          <div className="absolute top-2 right-2 px-2 py-1 bg-background/80 rounded-md backdrop-blur-sm">
            <span className="text-sm text-foreground">{views}</span>
          </div>
        </div>
        <div className="p-4">
          <h4 className="text-base font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h4>
          <div className="flex items-center gap-2 mt-3">
            <img
              src={channelAvatar}
              alt={channelName}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-muted-foreground text-sm">{channelName}</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground text-sm">{date}</span>
          </div>
        </div>
      </div>

      {/* Video Preview Modal */}
      {showPreview && extractedVideoId && (
        <div 
          className="fixed inset-0 bg-background/95 backdrop-blur-xl z-50 flex items-center justify-center p-4"
          onClick={() => setShowPreview(false)}
        >
          <div 
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPreview(false)}
              className="absolute -top-12 right-0 p-2 text-foreground hover:text-primary transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="aspect-video rounded-2xl overflow-hidden glass-card">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${extractedVideoId}?autoplay=1`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                <p className="text-muted-foreground text-sm">{channelName} • {views}</p>
              </div>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                Watch Full Video
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
