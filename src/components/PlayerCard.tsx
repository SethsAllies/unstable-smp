import { Player, calculateOverallRank, getWinRate, getKDRatio } from "@/data/mockData";

interface PlayerCardProps {
  player: Player;
  rank: number;
}

const tierColors = {
  Bronze: "bg-tier-bronze",
  Silver: "bg-tier-silver text-background",
  Gold: "bg-tier-gold text-background",
  Diamond: "bg-tier-diamond text-background",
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
    <div className="bg-card pixel-border pixel-shadow p-4 relative">
      {/* Rank Badge */}
      <div className="absolute -top-2 -left-2 bg-primary text-primary-foreground px-3 py-1 font-pixel text-xs">
        #{rank}
      </div>

      {/* Online Indicator */}
      {player.isOnline && (
        <div className="absolute top-2 right-2 flex items-center gap-2">
          <span className="w-3 h-3 bg-primary animate-pulse-glow" />
          <span className="font-retro text-primary text-sm">ONLINE</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-4 mt-4 mb-4">
        <div className="text-4xl">{player.avatar}</div>
        <div>
          <h3 className="font-pixel text-sm text-foreground leading-relaxed">
            {player.displayName}
          </h3>
          <p className="font-retro text-muted-foreground text-lg">@{player.username}</p>
        </div>
      </div>

      {/* Tier & Role */}
      <div className="flex gap-2 mb-4">
        <span className={`px-3 py-1 font-pixel text-xs ${tierColors[player.tier]}`}>
          {player.tier}
        </span>
        <span className={`px-3 py-1 font-pixel text-xs bg-muted ${roleColors[player.role]}`}>
          {player.role}
        </span>
      </div>

      {/* Team */}
      <p className="font-retro text-xl text-muted-foreground mb-4">
        Team: <span className="text-accent">{player.team}</span>
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-muted p-2 pixel-border">
          <p className="font-retro text-muted-foreground text-sm">PVP SCORE</p>
          <p className="font-pixel text-primary text-xs">{player.pvpScore}</p>
        </div>
        <div className="bg-muted p-2 pixel-border">
          <p className="font-retro text-muted-foreground text-sm">EVENT SCORE</p>
          <p className="font-pixel text-secondary text-xs">{player.eventScore}</p>
        </div>
        <div className="bg-muted p-2 pixel-border">
          <p className="font-retro text-muted-foreground text-sm">WIN RATE</p>
          <p className="font-pixel text-accent text-xs">{winRate}%</p>
        </div>
        <div className="bg-muted p-2 pixel-border">
          <p className="font-retro text-muted-foreground text-sm">K/D RATIO</p>
          <p className="font-pixel text-destructive text-xs">{kdRatio}</p>
        </div>
      </div>

      {/* Overall Rank */}
      <div className="bg-primary/20 p-3 pixel-border-primary">
        <p className="font-retro text-muted-foreground text-sm">OVERALL RANK SCORE</p>
        <p className="font-pixel text-primary text-lg retro-glow">{overallRank}</p>
      </div>

      {/* Bio */}
      <p className="font-retro text-muted-foreground text-lg mt-4 italic">"{player.bio}"</p>
    </div>
  );
}
