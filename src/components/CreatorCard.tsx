import { Youtube, Twitter, Instagram, ExternalLink } from "lucide-react";

interface CreatorCardProps {
  name: string;
  username: string;
  avatar: string;
  youtube?: string;
  twitter?: string;
  instagram?: string;
  subscribers?: string;
  role: string;
}

export function CreatorCard({
  name,
  username,
  avatar,
  youtube,
  twitter,
  instagram,
  subscribers,
  role,
}: CreatorCardProps) {
  return (
    <div className="glass-card-hover p-6 group">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={avatar}
            alt={name}
            className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/50 group-hover:ring-primary transition-all"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xs">✓</span>
          </div>
        </div>
        <div className="flex-1">
          <h3 className="font-pixel text-xs text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="font-retro text-lg text-muted-foreground">@{username}</p>
          <p className="font-retro text-sm text-secondary">{role}</p>
        </div>
      </div>

      {subscribers && (
        <div className="mt-4 px-3 py-2 bg-muted/50 rounded-lg">
          <p className="font-retro text-muted-foreground text-sm">Subscribers</p>
          <p className="font-pixel text-xs text-primary">{subscribers}</p>
        </div>
      )}

      <div className="flex gap-2 mt-4">
        {youtube && (
          <a
            href={youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-destructive/20 hover:bg-destructive/40 rounded-lg transition-colors group/btn"
          >
            <Youtube className="w-4 h-4 text-destructive" />
            <span className="font-retro text-sm text-destructive">YouTube</span>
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
    </div>
  );
}
