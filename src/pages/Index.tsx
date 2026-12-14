import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { PlayerCard } from "@/components/PlayerCard";
import { EventCard } from "@/components/EventCard";
import { Leaderboard } from "@/components/Leaderboard";
import { TeamStats } from "@/components/TeamStats";
import { LiveCreatorCard } from "@/components/LiveCreatorCard";
import { LiveVideoPreview, VideoPreviewSkeleton } from "@/components/LiveVideoPreview";
import { LiveStreamsSection } from "@/components/LiveStreamsSection";
import { MoreVideos } from "@/components/MoreVideos";
import { DiscordBanner } from "@/components/DiscordBanner";
import { EmbeddedWiki } from "@/components/EmbeddedWiki";
import { HowToJoin } from "@/components/HowToJoin";
import { WhatsNew } from "@/components/WhatsNew";
import { HeroBanner } from "@/components/HeroBanner";
import { CommunityPolls } from "@/components/CommunityPolls";
import { EventCountdowns } from "@/components/EventCountdowns";
import { NewsSection } from "@/components/NewsSection";
import { FanArtGallery } from "@/components/FanArtGallery";
import { LoreTimeline } from "@/components/LoreTimeline";
import { StatsTrendCharts } from "@/components/StatsTrendCharts";

import { PushNotificationBanner } from "@/components/PushNotificationBanner";
import { useYouTubeStats, CREATOR_CHANNEL_IDS, findChannelByName } from "@/hooks/useYouTubeStats";
import { useNotifications } from "@/hooks/useNotifications";
import { players, events, calculateOverallRank, backgroundImages } from "@/data/mockData";
import { Users, Calendar, Zap, Trophy, Loader2, RefreshCw, ChevronRight, Wrench, Play, Gamepad2 } from "lucide-react";

// Official Creators with channel IDs
const liveCreators = [
  {
    name: "SpokeIsHere",
    username: "spokeishere",
    channelId: CREATOR_CHANNEL_IDS.SpokeIsHere,
    youtube: "https://www.youtube.com/@Spokeishere",
    twitter: "https://twitter.com/spokeishere",
    instagram: "https://www.instagram.com/spokehere/",
    role: "SMP Founder",
  },
  {
    name: "ParrotX2",
    username: "parrotx2",
    channelId: CREATOR_CHANNEL_IDS.ParrotX2,
    youtube: "https://www.youtube.com/@ParrotX2",
    role: "Content Creator",
  },
  {
    name: "Wemmbu",
    username: "wemmbu",
    channelId: CREATOR_CHANNEL_IDS.Wemmbu,
    youtube: "https://www.youtube.com/@wemmbumc",
    role: "Lore Master",
  },
  {
    name: "FlameFrags",
    username: "flamefrags",
    channelId: CREATOR_CHANNEL_IDS.FlameFrags,
    youtube: "https://www.youtube.com/@FlameFragsMC",
    twitter: "https://x.com/flamefrags",
    instagram: "https://www.instagram.com/flamefrags/",
    role: "PvP Champion",
  },
];

// Dashboard Creator
const dashboardCreator = {
  name: "Seth",
  username: "alliedseth",
  channelId: CREATOR_CHANNEL_IDS.Seth,
  youtube: "https://www.youtube.com/@sethsallies",
  twitter: "https://x.com/alliedseth",
  role: "Dashboard Creator",
};

const Index = () => {
  const sortedPlayers = [...players].sort(
    (a, b) => calculateOverallRank(b) - calculateOverallRank(a)
  );

  const liveEvents = events.filter((e) => e.status === "Live");
  const upcomingEvents = events.filter((e) => e.status === "Upcoming");
  const completedEvents = events.filter((e) => e.status === "Completed");

  // Fetch live YouTube stats with auto-refresh
  const channelIds = useMemo(() => Object.values(CREATOR_CHANNEL_IDS), []);
  const { channels, videos, loading, error, refetch, lastUpdated } = useYouTubeStats(channelIds);

  // Notification system for new videos and live streams
  const { 
    notifications, 
    unreadCount, 
    markAsRead, 
    markAllAsRead, 
    clearNotifications 
  } = useNotifications(videos);

  // Helper to find channel data for a creator using improved matching
  const getChannelData = (creator: { name: string; channelId: string }) => {
    return findChannelByName(channels, creator.name);
  };

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${backgroundImages[0]})` }}
      />
      <div className="fixed inset-0 bg-background/80 pointer-events-none" />
      
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 py-6 relative z-10">
        <Header 
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
          onClearNotifications={clearNotifications}
        />

        {/* Push Notification Banner */}
        <PushNotificationBanner />

        {/* Hero Banner */}
        <HeroBanner />

        {/* Discord Banner */}
        <section className="mb-12">
          <DiscordBanner />
        </section>

        {/* What's New */}
        <WhatsNew />

        {/* Event Countdowns */}
        <EventCountdowns />

        {/* News & Updates */}
        <NewsSection />

        {/* Community Polls */}
        <CommunityPolls />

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

        {/* Creators Section with Live Stats */}
        <section id="creators" className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg solid-primary flex items-center justify-center text-lg">🎬</span>
              OFFICIAL CREATORS
              {loading && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
              {!loading && !error && (
                <span className="text-xs font-normal text-primary ml-2">● LIVE STATS</span>
              )}
            </h2>
            <div className="flex items-center gap-2">
              {lastUpdated && (
                <span className="text-xs text-muted-foreground">
                  Updated {lastUpdated.toLocaleTimeString()}
                </span>
              )}
              <button
                onClick={refetch}
                disabled={loading}
                className="p-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors disabled:opacity-50"
                title="Refresh stats"
              >
                <RefreshCw className={`w-4 h-4 text-muted-foreground ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
          {error && (
            <p className="text-sm text-destructive mb-4">Failed to load live stats: {error}</p>
          )}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveCreators.map((creator) => (
              <LiveCreatorCard 
                key={creator.username} 
                {...creator}
                channelData={getChannelData(creator)}
                loading={loading}
              />
            ))}
          </div>

          {/* Dashboard Creator */}
          <h2 className="text-xl font-bold text-foreground mt-10 mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center"><Wrench className="w-4 h-4 text-secondary" /></span>
            DASHBOARD CREATOR
          </h2>
          <div className="max-w-sm">
            <LiveCreatorCard 
              {...dashboardCreator}
              channelData={getChannelData(dashboardCreator)}
              loading={loading}
            />
          </div>
        </section>

        {/* Live Streams Section */}
        <LiveStreamsSection />

        {/* Latest Videos with Live Data */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center"><Play className="w-4 h-4 text-destructive" /></span>
            LATEST VIDEOS
            {loading && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
            {!loading && !error && videos.length > 0 && (
              <span className="text-xs font-normal text-primary ml-2">● LIVE</span>
            )}
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <VideoPreviewSkeleton key={i} />
              ))
            ) : error ? (
              <p className="col-span-full text-center text-destructive py-8">{error}</p>
            ) : videos.length > 0 ? (
              videos.slice(0, 5).map((video) => (
                <LiveVideoPreview key={video.videoId} video={video} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground py-8">
                No videos available
              </p>
            )}
          </div>
          {!loading && videos.length > 0 && (
            <MoreVideos initialVideos={videos} channelIds={channelIds} />
          )}
        </section>

        {/* Lore Timeline */}
        <LoreTimeline />

        {/* Stats & Trends */}
        <StatsTrendCharts />

        {/* Fan Art Gallery */}
        <FanArtGallery />

        {/* How to Join Section */}
        <HowToJoin />

        {/* Embedded Wiki Section */}
        <section id="wiki">
          <EmbeddedWiki />
        </section>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mt-12">
          {/* Left Column - Leaderboard */}
          <div className="lg:col-span-2 space-y-6">
            <section id="players">
              <Leaderboard limit={10} autoRefresh={true} />
            </section>

            <div>
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-primary" /> PLAYER PROFILES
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
                <div className="solid-accent p-4 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-foreground">📅 EVENTS</h2>
                  <Link 
                    to="/events" 
                    className="text-xs text-primary hover:underline flex items-center gap-1"
                  >
                    View All <ChevronRight className="w-3 h-3" />
                  </Link>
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
          <p className="text-lg font-bold solid-text">UNSTABLE SMP DASHBOARD</p>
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
