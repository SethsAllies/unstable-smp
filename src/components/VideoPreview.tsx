import { Play, ExternalLink } from "lucide-react";

interface VideoPreviewProps {
  title: string;
  thumbnail: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  date: string;
  url: string;
}

export function VideoPreview({
  title,
  thumbnail,
  channelName,
  channelAvatar,
  views,
  date,
  url,
}: VideoPreviewProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card-hover overflow-hidden group block"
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
          <span className="font-retro text-sm text-foreground">{views}</span>
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-retro text-lg text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h4>
        <div className="flex items-center gap-2 mt-3">
          <img
            src={channelAvatar}
            alt={channelName}
            className="w-6 h-6 rounded-full"
          />
          <span className="font-retro text-muted-foreground">{channelName}</span>
          <span className="text-muted-foreground">•</span>
          <span className="font-retro text-muted-foreground text-sm">{date}</span>
        </div>
      </div>
    </a>
  );
}
