import { Player, calculateOverallRank, getWinRate, getKDRatio } from "@/data/mockData";
import { Youtube, Twitter, Instagram } from "lucide-react";

interface PlayerCardProps {
  player: Player;
  rank: number;
}

const tierClasses = {
  Bronze: "tier-bronze",
  Silver: "tier-silver",
  Gold: "tier-gold",
  Diamond: "tier-diamond",
};

const roleColors = {
  Leader: "text-accent",
  PvP: "text-destructive",
  Builder: "text-primary",
  Lore: "text-secondary",
  Support: "text-neon-blue",
};

export function PlayerCard({ player, rank }: PlayerCardProps) {
  const overallRank = calculateOverallRank(player);
  const winRate = getWinRate(player);
  const kdRatio = getKDRatio(player);

  return (
    <div className="glass-card-hover p-6 relative group">
      {/* Rank Badge */}
      <div className="absolute -top-3 -left-3 w-10 h-10 gradient-primary rounded-xl flex items-center justify-center font-pixel text-xs text-primary-foreground glow-primary">
        #{rank}
      </div>

      {/* Online Indicator */}
      {player.isOnline && (
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <span className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" />
          <span className="font-retro text-primary text-sm">ONLINE</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-4 mt-4 mb-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-border group-hover:ring-primary/50 transition-all">
            {player.profileImage ? (
              <img
                src={player.profileImage}
                alt={player.displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center text-3xl">
                {player.avatar}
              </div>
            )}
          </div>
        </div>
        <div>
          <h3 className="font-pixel text-xs text-foreground leading-relaxed group-hover:text-primary transition-colors">
            {player.displayName}
          </h3>
          <p className="font-retro text-muted-foreground text-lg">@{player.username}</p>
        </div>
      </div>

      {/* Tier & Role */}
      <div className="flex gap-2 mb-4">
        <span className={`px-3 py-1 font-pixel text-xs rounded-lg ${tierClasses[player.tier]}`}>
          {player.tier}
        </span>
        <span className={`px-3 py-1 font-pixel text-xs rounded-lg bg-muted ${roleColors[player.role]}`}>
          {player.role}
        </span>
      </div>

      {/* Team */}
      <p className="font-retro text-xl text-muted-foreground mb-4">
        Team: <span className="text-accent">{player.team}</span>
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[
          { label: "PVP SCORE", value: player.pvpScore, color: "text-primary" },
          { label: "EVENT SCORE", value: player.eventScore, color: "text-secondary" },
          { label: "WIN RATE", value: `${winRate}%`, color: "text-accent" },
          { label: "K/D RATIO", value: kdRatio, color: "text-destructive" },
        ].map((stat) => (
          <div key={stat.label} className="bg-muted/50 p-3 rounded-lg">
            <p className="font-retro text-muted-foreground text-sm">{stat.label}</p>
            <p className={`font-pixel text-xs ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Overall Rank */}
      <div className="bg-primary/10 p-4 rounded-xl border border-primary/20">
        <p className="font-retro text-muted-foreground text-sm">OVERALL RANK SCORE</p>
        <p className="font-pixel text-primary text-lg text-glow">{overallRank}</p>
      </div>

      {/* Social Links */}
      {player.socials && (
        <div className="flex gap-2 mt-4">
          {player.socials.youtube && (
            <a
              href={player.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-destructive/20 hover:bg-destructive/40 rounded-lg transition-colors"
            >
              <Youtube className="w-4 h-4 text-destructive" />
            </a>
          )}
          {player.socials.twitter && (
            <a
              href={player.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-neon-blue/20 hover:bg-neon-blue/40 rounded-lg transition-colors"
            >
              <Twitter className="w-4 h-4 text-neon-blue" />
            </a>
          )}
          {player.socials.instagram && (
            <a
              href={player.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-neon-pink/20 hover:bg-neon-pink/40 rounded-lg transition-colors"
            >
              <Instagram className="w-4 h-4 text-neon-pink" />
            </a>
          )}
        </div>
      )}

      {/* Bio */}
      <p className="font-retro text-muted-foreground text-lg mt-4 italic">"{player.bio}"</p>
    </div>
  );
}
