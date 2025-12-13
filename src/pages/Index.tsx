import { Header } from "@/components/Header";
import { PlayerCard } from "@/components/PlayerCard";
import { EventCard } from "@/components/EventCard";
import { Leaderboard } from "@/components/Leaderboard";
import { TeamStats } from "@/components/TeamStats";
import { players, events, calculateOverallRank } from "@/data/mockData";

const Index = () => {
  const sortedPlayers = [...players].sort(
    (a, b) => calculateOverallRank(b) - calculateOverallRank(a)
  );

  const liveEvents = events.filter((e) => e.status === "Live");
  const upcomingEvents = events.filter((e) => e.status === "Upcoming");
  const completedEvents = events.filter((e) => e.status === "Completed");

  return (
    <div className="min-h-screen bg-background relative">
      {/* Scanline Overlay */}
      <div className="fixed inset-0 scanline pointer-events-none z-50" />

      <div className="container mx-auto px-4 py-6 relative z-10">
        <Header />

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "TOTAL PLAYERS", value: players.length, icon: "👥" },
            { label: "TOTAL EVENTS", value: events.length, icon: "📅" },
            { label: "LIVE EVENTS", value: liveEvents.length, icon: "🔴" },
            { label: "UPCOMING", value: upcomingEvents.length, icon: "⏳" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card pixel-border pixel-shadow p-4 text-center"
            >
              <span className="text-3xl">{stat.icon}</span>
              <p className="font-retro text-lg text-muted-foreground mt-2">
                {stat.label}
              </p>
              <p className="font-pixel text-2xl text-primary retro-glow">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Leaderboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Leaderboard Section */}
            <section id="players">
              <Leaderboard players={players} />
            </section>

            {/* Player Cards */}
            <div>
              <h2 className="font-pixel text-sm text-foreground mb-4 flex items-center gap-2">
                <span className="text-2xl">🎮</span> PLAYER PROFILES
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {sortedPlayers.slice(0, 4).map((player, index) => (
                  <PlayerCard key={player.id} player={player} rank={index + 1} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Teams & Events */}
          <div className="space-y-6">
            {/* Team Stats */}
            <section id="teams">
              <TeamStats />
            </section>

            {/* Events Section */}
            <section id="events">
              <div className="bg-card pixel-border pixel-shadow">
                <div className="bg-accent p-3">
                  <h2 className="font-pixel text-sm text-accent-foreground text-center">
                    📅 EVENTS 📅
                  </h2>
                </div>

                <div className="p-4 space-y-4">
                  {/* Live Events */}
                  {liveEvents.length > 0 && (
                    <div>
                      <h3 className="font-pixel text-xs text-primary mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary animate-pulse" />
                        HAPPENING NOW
                      </h3>
                      {liveEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  )}

                  {/* Upcoming Events */}
                  {upcomingEvents.length > 0 && (
                    <div>
                      <h3 className="font-pixel text-xs text-neon-blue mb-3">
                        ⏳ COMING SOON
                      </h3>
                      {upcomingEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  )}

                  {/* Recent Completed */}
                  <div>
                    <h3 className="font-pixel text-xs text-muted-foreground mb-3">
                      ✅ RECENTLY COMPLETED
                    </h3>
                    <div className="space-y-3">
                      {completedEvents.slice(0, 2).map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center bg-card pixel-border p-4">
          <p className="font-pixel text-xs text-muted-foreground">
            UNSTABLE SMP DASHBOARD v1.0
          </p>
          <p className="font-retro text-lg text-muted-foreground mt-2">
            Data sourced from YouTube, Fandom Wikis & Community
          </p>
          <p className="font-retro text-lg text-primary animate-blink mt-2">
            █ PRESS START TO CONTINUE █
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;