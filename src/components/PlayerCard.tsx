import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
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
  const canonicalNames: Record<string, string> = { spokeishere: "spokeishere", parrotx2: "parrotx2", wemmbu: "wemmbumc", flamefrags: "flamefragsmc", ashswag: "ashswag" };
  const biographyUsername = canonicalNames[player.displayName.toLowerCase()] || player.username;
  const { data: biography } = useQuery({
    queryKey: ["player-biography", biographyUsername],
    queryFn: async () => {
      const { data, error } = await supabase.from("players").select("bio").ilike("username", biographyUsername).maybeSingle();
      if (error) throw error;
      return data?.bio ?? null;
    },
  });
  const overallRank = calculateOverallRank(player);
  const winRate = getWinRate(player);
  const kdRatio = getKDRatio(player);

  return (
    <div className="glass-card-hover p-6 relative group">
      {/* Rank Badge */}
      <div className="absolute -top-3 -left-3 w-10 h-10 solid-primary rounded-xl flex items-center justify-center text-sm font-bold text-primary-foreground glow-primary">
        #{rank}
      </div>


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
          <h3 className="font-mojangles text-base text-foreground leading-relaxed group-hover:text-primary transition-colors">
            {player.displayName}
          </h3>
          <p className="text-sm text-muted-foreground">@{player.username}</p>
        </div>
      </div>

      {/* Tier & Role */}
      <div className="flex gap-2 mb-4">
        <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${tierClasses[player.tier]}`}>
          {player.tier}
        </span>
        <span className={`px-3 py-1 text-xs font-semibold rounded-lg bg-muted ${roleColors[player.role]}`}>
          {player.role}
        </span>
      </div>

      {/* Team */}
      <p className="text-sm text-muted-foreground mb-4">
        Team: <span className="text-accent font-semibold">{player.team}</span>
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
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className={`font-mojangles text-lg ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Overall Rank */}
      <div className="bg-primary/10 p-4 rounded-xl border border-primary/20">
        <p className="text-xs text-muted-foreground">OVERALL RANK SCORE</p>
        <p className="font-mojangles text-xl text-primary text-glow">{overallRank}</p>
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
      <p className="text-sm text-muted-foreground mt-4 italic">"{biography || player.bio}"</p>
    </div>
  );
}
