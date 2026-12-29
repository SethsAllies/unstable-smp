import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import { TrendingUp } from "lucide-react";

export function StatsTrendCharts() {
  const [players, setPlayers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"pvp" | "events">("pvp");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("players")
        .select("display_name, pvp_score, event_score, lore_points, kills, deaths, wins, losses")
        .order("pvp_score", { ascending: false })
        .limit(10);
      setPlayers(data ?? []);
      setLoading(false);
    })();
  }, []);

  const pvpData = useMemo(() =>
    players.map((p) => ({
      name: p.display_name?.length > 10 ? p.display_name.slice(0, 10) + "…" : p.display_name,
      "PvP Score": p.pvp_score ?? 0,
      Kills: p.kills ?? 0,
      Deaths: p.deaths ?? 0,
    })), [players]
  );

  const eventData = useMemo(() =>
    players.map((p) => ({
      name: p.display_name?.length > 10 ? p.display_name.slice(0, 10) + "…" : p.display_name,
      "Event Score": p.event_score ?? 0,
      "Lore Points": p.lore_points ?? 0,
      Wins: p.wins ?? 0,
    })), [players]
  );

  const tabs = [
    { key: "pvp" as const, label: "PvP Stats" },
    { key: "events" as const, label: "Event Stats" },
  ];

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center"><TrendingUp className="w-4 h-4 text-primary" /></span>
        STATS & TRENDS
      </h2>

      <div className="glass-card overflow-hidden">
        <div className="flex border-b border-border">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 py-3 text-sm font-bold transition-colors ${
                tab === t.key ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-4 md:p-6">
          {loading ? (
            <div className="h-64 animate-pulse bg-muted/30 rounded-lg" />
          ) : players.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">No player data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={tab === "pvp" ? pvpData : eventData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                    color: "hsl(var(--foreground))",
                  }}
                />
                <Legend />
                {tab === "pvp" ? (
                  <>
                    <Bar dataKey="PvP Score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Kills" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Deaths" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
                  </>
                ) : (
                  <>
                    <Bar dataKey="Event Score" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Lore Points" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Wins" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </>
                )}
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </section>
  );
}
