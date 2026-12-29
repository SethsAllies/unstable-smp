import { useState } from "react";
import { Link } from "react-router-dom";
import { Youtube, Twitter, Instagram, Eye, Users, Loader2, BadgeCheck, ArrowRight } from "lucide-react";
import { YouTubeChannel } from "@/hooks/useYouTubeStats";

interface LiveCreatorCardProps {
  name: string;
  username: string;
  channelId: string;
  youtube?: string;
  twitter?: string;
  instagram?: string;
  role: string;
  channelData?: YouTubeChannel;
  loading?: boolean;
  profileTo?: string;
}

export function LiveCreatorCard({
  name,
  username,
  channelId,
  youtube,
  twitter,
  instagram,
  role,
  channelData,
  loading,
  profileTo,
}: LiveCreatorCardProps) {
  const [imageError, setImageError] = useState(false);
  
  // Use channelData profileImage, fallback to a placeholder
  const profileImage = channelData?.profileImage;
  const subscribers = channelData?.subscriberCount || "Loading...";
  const totalViews = channelData?.viewCount 
    ? formatLargeNumber(channelData.viewCount) 
    : "Loading...";

  const handleImageError = () => {
    setImageError(true);
  };

  const renderAvatar = () => {
    if (loading) {
      return (
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      );
    }
    
    if (imageError || !profileImage) {
      // Fallback to initials avatar
      return (
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center ring-2 ring-primary/50 group-hover:ring-primary transition-all">
          <span className="font-mojangles text-xl text-primary-foreground">
            {name.charAt(0).toUpperCase()}
          </span>
        </div>
      );
    }
    
    return (
      <img
        src={profileImage}
        alt={name}
        className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/50 group-hover:ring-primary transition-all"
        onError={handleImageError}
      />
    );
  };

  return (
    <div className="glass-card-hover p-6 group">
      <div className="flex items-center gap-4">
        <div className="relative">
          {renderAvatar()}
          <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
            <BadgeCheck className="h-3.5 w-3.5 text-primary-foreground" aria-hidden="true" />
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground">@{username}</p>
          <p className="text-xs text-secondary">{role}</p>
        </div>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-2 gap-2 mt-4">
        <div className="px-3 py-2 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
            <Users className="w-3 h-3" />
            <span>Subscribers</span>
          </div>
          <p className="text-sm font-bold text-primary">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : subscribers}
          </p>
        </div>
        <div className="px-3 py-2 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
            <Eye className="w-3 h-3" />
            <span>Total Views</span>
          </div>
          <p className="text-sm font-bold text-accent">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : totalViews}
          </p>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        {youtube && (
          <a
            href={youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-destructive/20 hover:bg-destructive/40 rounded-lg transition-colors group/btn"
          >
            <Youtube className="w-4 h-4 text-destructive" />
            <span className="text-sm text-destructive">YouTube</span>
          </a>
        )}
        {twitter && (
          <a
            href={twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-neon-blue/20 hover:bg-neon-blue/40 rounded-lg transition-colors"
          >
            <Twitter className="w-4 h-4 text-neon-blue" />
          </a>
        )}
        {instagram && (
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-neon-pink/20 hover:bg-neon-pink/40 rounded-lg transition-colors"
          >
            <Instagram className="w-4 h-4 text-neon-pink" />
          </a>
        )}
      </div>

      {profileTo && (
        <Link to={profileTo} className="mt-4 inline-flex items-center gap-2 text-xs text-primary transition-colors hover:text-primary/80">
          VIEW PROFILE <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

function formatLargeNumber(count: string | number): string {
  const num = typeof count === 'string' ? parseInt(count) : count;
  if (num >= 1000000000) {
    return `${(num / 1000000000).toFixed(1)}B`;
  } else if (num >= 1000000) {
    return `${(num / 1000000).toFixed(0)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K`;
  }
  return count.toString();
}
