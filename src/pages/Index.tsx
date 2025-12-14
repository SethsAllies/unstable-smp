import { Header } from "@/components/Header";
import { PlayerCard } from "@/components/PlayerCard";
import { EventCard } from "@/components/EventCard";
import { Leaderboard } from "@/components/Leaderboard";
import { TeamStats } from "@/components/TeamStats";
import { CreatorCard } from "@/components/CreatorCard";
import { VideoPreview } from "@/components/VideoPreview";
import { DiscordBanner } from "@/components/DiscordBanner";
import { EmbeddedWiki } from "@/components/EmbeddedWiki";
import { players, events, creators, latestVideos, calculateOverallRank, backgroundImages } from "@/data/mockData";
import { Users, Calendar, Zap, Trophy } from "lucide-react";

const Index = () => {
  const sortedPlayers = [...players].sort(
    (a, b) => calculateOverallRank(b) - calculateOverallRank(a)
  );

  const liveEvents = events.filter((e) => e.status === "Live");
  const upcomingEvents = events.filter((e) => e.status === "Upcoming");
  const completedEvents = events.filter((e) => e.status === "Completed");

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${backgroundImages[0]})` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background/95 to-background pointer-events-none" />
      
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 py-6 relative z-10">
        <Header />

        {/* Discord Banner */}
        <section className="mb-12">
          <DiscordBanner />
        </section>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "TOTAL PLAYERS", value: players.length, icon: Users, color: "primary" },
            { label: "TOTAL EVENTS", value: events.length, icon: Calendar, color: "secondary" },
            { label: "LIVE EVENTS", value: liveEvents.length, icon: Zap, color: "destructive" },
            { label: "UPCOMING", value: upcomingEvents.length, icon: Trophy, color: "accent" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card-hover p-6 text-center group">
              <div className={`w-12 h-12 mx-auto mb-4 rounded-xl bg-${stat.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}`} />
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Creators Section */}
        <section id="creators" className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-lg">🎬</span>
            OFFICIAL CREATORS
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {creators.map((creator) => (
              <CreatorCard key={creator.username} {...creator} />
            ))}
          </div>
        </section>

        {/* Latest Videos */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center text-lg">▶️</span>
            LATEST VIDEOS
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {latestVideos.map((video) => (
              <VideoPreview key={video.id} {...video} />
            ))}
          </div>
        </section>

        {/* Embedded Wiki Section */}
        <section id="wiki">
          <EmbeddedWiki />
        </section>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mt-12">
          {/* Left Column - Leaderboard */}
          <div className="lg:col-span-2 space-y-6">
            <section id="players">
              <Leaderboard players={players} />
            </section>

            <div>
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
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
            <section id="teams">
              <TeamStats />
            </section>

            <section id="events">
              <div className="glass-card overflow-hidden">
                <div className="gradient-accent p-4">
                  <h2 className="text-sm font-bold text-foreground text-center">📅 EVENTS</h2>
                </div>
                <div className="p-4 space-y-4">
                  {liveEvents.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold text-primary mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        HAPPENING NOW
                      </h3>
                      {liveEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  )}
                  {upcomingEvents.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold text-neon-blue mb-3">⏳ COMING SOON</h3>
                      {upcomingEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  )}
                  <div>
                    <h3 className="text-xs font-bold text-muted-foreground mb-3">✅ RECENT</h3>
                    {completedEvents.slice(0, 2).map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center glass-card p-8">
          <p className="text-lg font-bold gradient-text">UNSTABLE SMP DASHBOARD</p>
          <p className="text-muted-foreground mt-2">
            Data sourced from YouTube, Fandom Wikis & Community
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="https://discord.gg/unstableevents" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Discord</a>
            <a href="https://unstable-universe-mc.fandom.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Wiki</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;