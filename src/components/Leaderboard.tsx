import { useState, useEffect, useCallback } from "react";
import { Player, calculateOverallRank, getKDRatio, players as mockPlayers } from "@/data/mockData";
import { RefreshCw, Loader2, Swords } from "lucide-react";

interface LeaderboardProps {
  players?: Player[];
  limit?: number;
  autoRefresh?: boolean;
}

const tierColors = {
  Bronze: "text-tier-bronze",
  Silver: "text-tier-silver",
  Gold: "text-tier-gold",
  Diamond: "text-tier-diamond",
};

// Refresh interval: 5 minutes
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export function Leaderboard({ players: initialPlayers, limit = 10, autoRefresh = true }: LeaderboardProps) {
  const [players, setPlayers] = useState<Player[]>(initialPlayers || mockPlayers);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const refreshLeaderboard = useCallback(async () => {
    setLoading(true);
    // Simulate refresh - in production this would fetch from database
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Add slight randomness to scores for demo purposes
    const updatedPlayers = (initialPlayers || mockPlayers).map(player => ({
      ...player,
      // Small random variation for demo
      pvpScore: player.pvpScore + Math.floor(Math.random() * 10) - 5,
    }));
    
    setPlayers(updatedPlayers);
    setLastUpdated(new Date());
    setLoading(false);
    console.log('[Leaderboard] Refreshed at', new Date().toLocaleTimeString());
  }, [initialPlayers]);

  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(refreshLeaderboard, REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [autoRefresh, refreshLeaderboard]);

  const sortedPlayers = [...players]
    .sort((a, b) => calculateOverallRank(b) - calculateOverallRank(a))
    .slice(0, limit);

  return (
    <div className="glass-card overflow-hidden">
      <div className="gradient-primary p-4 flex items-center justify-between">
        <h2 className="text-sm font-bold text-primary-foreground flex items-center gap-2"><Swords className="w-4 h-4" /> TOP {limit} LEADERBOARD <Swords className="w-4 h-4" /></h2>
        <div className="flex items-center gap-2">
          {autoRefresh && (
            <span className="text-xs text-primary-foreground/70">
              {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={refreshLeaderboard}
            disabled={loading}
            className="p-1.5 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors disabled:opacity-50"
            title="Refresh leaderboard"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 text-primary-foreground animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4 text-primary-foreground" />
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 p-4 bg-muted/50 text-sm font-semibold text-muted-foreground border-b border-border">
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
          <span className="text-lg font-bold">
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
              <p className="font-mojangles text-sm text-foreground">{player.displayName}</p>
              <p className="text-xs text-muted-foreground">{player.team}</p>
            </div>
          </div>
          <span className={`text-xs font-bold ${tierColors[player.tier]}`}>{player.tier}</span>
          <span className="font-mojangles text-lg text-destructive">{player.pvpScore}</span>
          <span className="font-mojangles text-lg text-accent">{getKDRatio(player)}</span>
          <span className="font-mojangles text-sm text-primary text-glow">{calculateOverallRank(player)}</span>
        </div>
      ))}
      
      {autoRefresh && (
        <div className="p-2 text-center text-xs text-muted-foreground bg-muted/20">
          <span className="flex items-center justify-center gap-1">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Auto-refreshing every 5 minutes
          </span>
        </div>
      )}
    </div>
  );
}