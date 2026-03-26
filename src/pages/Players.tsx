import { useState } from "react";
import { Header } from "@/components/Header";
import { PlayerCard } from "@/components/PlayerCard";
import { Leaderboard } from "@/components/Leaderboard";
import { players, calculateOverallRank, backgroundImages } from "@/data/mockData";
import { Gamepad2, Search } from "lucide-react";

const Players = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [teamFilter, setTeamFilter] = useState<string | null>(null);

  const sortedPlayers = [...players].sort(
    (a, b) => calculateOverallRank(b) - calculateOverallRank(a)
  );

  const teams = [...new Set(players.map((p) => p.team))];

  const filteredPlayers = sortedPlayers.filter((player) => {
    const matchesSearch =
      player.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTeam = !teamFilter || player.team === teamFilter;
    return matchesSearch && matchesTeam;
  });

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${backgroundImages[1]})` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background/95 to-background pointer-events-none" />
      
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 py-6 relative z-10">
        <Header />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Players</h1>
          <p className="text-muted-foreground">
            Top players on Unstable SMP ranked by MCTiers and wiki data
          </p>
        </div>

        {/* Search & Filter */}
        <div className="glass-card p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search players by name, username, or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {teams.map((team) => (
                <button
                  key={team}
                  onClick={() => setTeamFilter(teamFilter === team ? null : team)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    teamFilter === team
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {team}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <section className="mb-12">
          <Leaderboard players={players} />
        </section>

        {/* Player Profiles Grid */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center"><Gamepad2 className="w-4 h-4 text-primary-foreground" /></span>
            ALL PLAYER PROFILES
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPlayers.map((player, index) => (
              <PlayerCard key={player.id} player={player} rank={index + 1} />
            ))}
            {filteredPlayers.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground py-8">
                No players found matching your search.
              </p>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center glass-card p-8">
          <p className="text-lg font-bold gradient-text">UNSTABLE SMP DASHBOARD</p>
          <p className="text-muted-foreground mt-2">
            Data sourced from MCTiers, Fandom Wikis & Community
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Players;
