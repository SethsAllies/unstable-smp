import { Player, calculateOverallRank, getWinRate, getKDRatio } from "@/data/mockData";

interface LeaderboardProps {
  players: Player[];
}

const tierColors = {
  Bronze: "text-tier-bronze",
  Silver: "text-tier-silver",
  Gold: "text-tier-gold",
  Diamond: "text-tier-diamond",
};

export function Leaderboard({ players }: LeaderboardProps) {
  const sortedPlayers = [...players].sort(
    (a, b) => calculateOverallRank(b) - calculateOverallRank(a)
  );

  return (
    <div className="bg-card pixel-border pixel-shadow overflow-hidden">
      {/* Header */}
      <div className="bg-primary p-3">
        <h2 className="font-pixel text-sm text-primary-foreground text-center">
          ⚔️ LEADERBOARD ⚔️
        </h2>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-7 gap-2 p-3 bg-muted font-retro text-sm text-muted-foreground border-b-4 border-border">
        <span>RANK</span>
        <span className="col-span-2">PLAYER</span>
        <span>TIER</span>
        <span>PVP</span>
        <span>K/D</span>
        <span>SCORE</span>
      </div>

      {/* Player Rows */}
      {sortedPlayers.map((player, index) => (
        <div
          key={player.id}
          className={`grid grid-cols-7 gap-2 p-3 items-center border-b-2 border-border hover:bg-muted/50 transition-colors ${
            index < 3 ? "bg-primary/10" : ""
          }`}
        >
          {/* Rank */}
          <span className="font-pixel text-lg">
            {index === 0 && "🥇"}
            {index === 1 && "🥈"}
            {index === 2 && "🥉"}
            {index > 2 && `#${index + 1}`}
          </span>

          {/* Player */}
          <div className="col-span-2 flex items-center gap-2">
            <span className="text-2xl">{player.avatar}</span>
            <div>
              <p className="font-pixel text-xs text-foreground leading-relaxed">
                {player.displayName}
              </p>
              <p className="font-retro text-sm text-muted-foreground">
                {player.team}
              </p>
            </div>
            {player.isOnline && (
              <span className="w-2 h-2 bg-primary animate-pulse" />
            )}
          </div>

          {/* Tier */}
          <span className={`font-pixel text-xs ${tierColors[player.tier]}`}>
            {player.tier}
          </span>

          {/* PVP Score */}
          <span className="font-retro text-xl text-destructive">
            {player.pvpScore}
          </span>

          {/* K/D */}
          <span className="font-retro text-xl text-accent">
            {getKDRatio(player)}
          </span>

          {/* Overall Score */}
          <span className="font-pixel text-xs text-primary retro-glow">
            {calculateOverallRank(player)}
          </span>
        </div>
      ))}
    </div>
  );
}
