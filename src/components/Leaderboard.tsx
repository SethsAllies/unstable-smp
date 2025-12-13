import { Player, calculateOverallRank, getKDRatio } from "@/data/mockData";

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
    <div className="glass-card overflow-hidden">
      <div className="gradient-primary p-4">
        <h2 className="font-pixel text-sm text-primary-foreground text-center">⚔️ LEADERBOARD ⚔️</h2>
      </div>

      <div className="grid grid-cols-7 gap-2 p-4 bg-muted/50 font-retro text-sm text-muted-foreground border-b border-border">
        <span>RANK</span>
        <span className="col-span-2">PLAYER</span>
        <span>TIER</span>
        <span>PVP</span>
        <span>K/D</span>
        <span>SCORE</span>
      </div>

      {sortedPlayers.map((player, index) => (
        <div
          key={player.id}
          className={`grid grid-cols-7 gap-2 p-4 items-center border-b border-border/50 hover:bg-muted/30 transition-colors ${index < 3 ? "bg-primary/5" : ""}`}
        >
          <span className="font-pixel text-lg">
            {index === 0 && "🥇"}
            {index === 1 && "🥈"}
            {index === 2 && "🥉"}
            {index > 2 && `#${index + 1}`}
          </span>
          <div className="col-span-2 flex items-center gap-3">
            {player.profileImage ? (
              <img src={player.profileImage} alt={player.displayName} className="w-10 h-10 rounded-full object-cover" />
            ) : (
              <span className="text-2xl">{player.avatar}</span>
            )}
            <div>
              <p className="font-pixel text-xs text-foreground">{player.displayName}</p>
              <p className="font-retro text-sm text-muted-foreground">{player.team}</p>
            </div>
            {player.isOnline && <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />}
          </div>
          <span className={`font-pixel text-xs ${tierColors[player.tier]}`}>{player.tier}</span>
          <span className="font-retro text-xl text-destructive">{player.pvpScore}</span>
          <span className="font-retro text-xl text-accent">{getKDRatio(player)}</span>
          <span className="font-pixel text-xs text-primary text-glow">{calculateOverallRank(player)}</span>
        </div>
      ))}
    </div>
  );
}