import { useState } from "react";
import { Search, TrendingUp, Trophy, Users, Flag } from "lucide-react";
import { PageChapter, PageIntro, SiteShell } from "@/components/SiteShell";
import { PlayerCard } from "@/components/PlayerCard";
import { Reveal } from "@/components/Reveal";
import { players, calculateOverallRank, getWinRate } from "@/data/mockData";

const Players = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [teamFilter, setTeamFilter] = useState<string | null>(null);

  const sortedPlayers = [...players].sort(
    (a, b) => calculateOverallRank(b) - calculateOverallRank(a)
  );

  const teams = [...new Set(players.map((p) => p.team))];

  const filteredPlayers = sortedPlayers.filter((player) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      player.displayName.toLowerCase().includes(query) ||
      player.username.toLowerCase().includes(query) ||
      player.role.toLowerCase().includes(query);
    const matchesTeam = !teamFilter || player.team === teamFilter;
    return matchesSearch && matchesTeam;
  });

  const averageWinRate = Math.round(
    players.reduce((total, player) => total + getWinRate(player), 0) / players.length
  );

  const stats = [
    { label: "ROSTER PROFILES", value: players.length, icon: Users, iconClass: "text-primary", boxClass: "bg-primary/15" },
    { label: "FACTIONS", value: teams.length, icon: Flag, iconClass: "text-secondary", boxClass: "bg-secondary/15" },
    { label: "AVERAGE WIN RATE", value: `${averageWinRate}%`, icon: TrendingUp, iconClass: "text-destructive", boxClass: "bg-destructive/15" },
    { label: "TOP RANK SCORE", value: calculateOverallRank(sortedPlayers[0]), icon: Trophy, iconClass: "text-accent", boxClass: "bg-accent/15" },
  ];

  return (
    <SiteShell>
      <PageIntro
        eyebrow="THE ROSTER"
        title={<>Player <span className="text-primary">Profiles</span></>}
        description="Top players on Unstable SMP ranked by MCTiers and wiki data. Search the roster, filter by faction, and compare the numbers behind every name."
      />

      <Reveal>
        <section aria-label="Roster at a glance" className="glass-card relative overflow-hidden p-3 md:p-4">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="group rounded-2xl border border-transparent p-4 transition-all hover:border-border/70 hover:bg-muted/30 md:p-5">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.boxClass} transition-transform group-hover:-rotate-6 group-hover:scale-110`}>
                    <stat.icon className={`h-5 w-5 ${stat.iconClass}`} />
                  </div>
                  <div>
                    <p className="font-mojangles text-3xl leading-none text-foreground">{stat.value}</p>
                    <p className="mt-1.5 text-[10px] tracking-wider text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <PageChapter
        id="roster"
        number="01"
        eyebrow="ALL PLAYER PROFILES"
        title="Meet the roster."
        description="Every profile is ranked by overall score. Narrow the list by searching a name, username, or role, or by picking a faction."
      >
        <Reveal>
          <section aria-label="Search and filter players" className="glass-card p-4 md:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <label htmlFor="player-search" className="sr-only">Search players</label>
                <input
                  id="player-search"
                  type="search"
                  placeholder="Search players by name, username, or role..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-background/60 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by faction">
                {teams.map((team) => (
                  <button
                    key={team}
                    type="button"
                    aria-pressed={teamFilter === team}
                    onClick={() => setTeamFilter(teamFilter === team ? null : team)}
                    className={`rounded-xl px-4 py-2.5 text-xs tracking-wider transition-all ${
                      teamFilter === team
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/15"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {team}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section aria-label="Player profiles">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredPlayers.map((player, index) => (
                <PlayerCard key={player.id} player={player} rank={index + 1} />
              ))}
            </div>
            {filteredPlayers.length === 0 && (
              <p className="glass-card p-8 text-center text-muted-foreground">
                No players found matching your search.
              </p>
            )}
          </section>
        </Reveal>
      </PageChapter>
    </SiteShell>
  );
};

export default Players;
