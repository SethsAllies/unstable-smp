import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clapperboard,
  Gamepad2,
  Loader2,
  Play,
  Radio,
  RefreshCw,
  Sparkles,
  Trophy,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";
import { HeroBanner } from "@/components/HeroBanner";
import { Reveal } from "@/components/Reveal";
import { LiveCreatorCard } from "@/components/LiveCreatorCard";
import { LiveVideoPreview, VideoPreviewSkeleton } from "@/components/LiveVideoPreview";
import { LiveStreamsSection } from "@/components/LiveStreamsSection";
import { MoreVideos } from "@/components/MoreVideos";
import { DiscordBanner } from "@/components/DiscordBanner";
import { EmbeddedWiki } from "@/components/EmbeddedWiki";
import { HowToJoin } from "@/components/HowToJoin";
import { WhatsNew } from "@/components/WhatsNew";
import { CommunityPolls } from "@/components/CommunityPolls";
import { EventCountdowns } from "@/components/EventCountdowns";
import { NewsSection } from "@/components/NewsSection";
import { FanArtGallery } from "@/components/FanArtGallery";
import { LoreTimeline } from "@/components/LoreTimeline";
import { StatsTrendCharts } from "@/components/StatsTrendCharts";
import { PushNotificationBanner } from "@/components/PushNotificationBanner";
import { useYouTubeStats, CREATOR_CHANNEL_IDS, findChannelByName } from "@/hooks/useYouTubeStats";
import { useNotifications } from "@/hooks/useNotifications";
import { useEvents } from "@/hooks/useEvents";
import { players } from "@/data/mockData";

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
    username: "wemmbumc",
    channelId: CREATOR_CHANNEL_IDS.Wemmbu,
    youtube: "https://www.youtube.com/@wemmbumc",
    role: "Lore Master",
  },
  {
    name: "FlameFrags",
    username: "flamefragsmc",
    channelId: CREATOR_CHANNEL_IDS.FlameFrags,
    youtube: "https://www.youtube.com/@FlameFragsMC",
    twitter: "https://x.com/flamefrags",
    instagram: "https://www.instagram.com/flamefrags/",
    role: "PvP Champion",
  },
];

const dashboardCreator = {
  name: "Seth",
  username: "alliedseth",
  channelId: CREATOR_CHANNEL_IDS.Seth,
  youtube: "https://www.youtube.com/@sethsallies",
  twitter: "https://x.com/alliedseth",
  role: "Dashboard Creator",
};

interface HomeChapterProps {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

function HomeChapter({ id, number, eyebrow, title, description, children }: HomeChapterProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <Reveal>
        <div className="grid gap-5 border-t border-border/70 pt-8 md:grid-cols-[0.75fr_1.25fr] md:items-end">
          <div>
            <p className="font-mojangles text-xs tracking-[0.18em] text-primary">{number} / {eyebrow}</p>
            <h2 id={`${id}-title`} className="mt-3 max-w-xl font-mojangles text-3xl leading-tight text-foreground md:text-4xl">{title}</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground md:justify-self-end md:text-base">{description}</p>
        </div>
      </Reveal>
      <div className="mt-10 space-y-10">{children}</div>
    </section>
  );
}

const Index = () => {
  const { events, liveEvents, upcomingEvents } = useEvents({ includeYouTube: false });
  const channelIds = useMemo(() => Object.values(CREATOR_CHANNEL_IDS), []);
  const { channels, videos, loading, error, refetch, lastUpdated } = useYouTubeStats(channelIds);
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications,
  } = useNotifications(videos);

  const getChannelData = (creator: { name: string }) => findChannelByName(channels, creator.name);

  const stats = [
    { label: "ROSTER PROFILES", value: players.length, icon: Users, iconClass: "text-primary", boxClass: "bg-primary/15" },
    { label: "TRACKED EVENTS", value: events.length, icon: CalendarDays, iconClass: "text-secondary", boxClass: "bg-secondary/15" },
    { label: "LIVE CHAPTERS", value: liveEvents.length, icon: Zap, iconClass: "text-destructive", boxClass: "bg-destructive/15" },
    { label: "UPCOMING EVENTS", value: upcomingEvents.length, icon: Trophy, iconClass: "text-accent", boxClass: "bg-accent/15" },
  ];

  const discoveryLinks = [
    { to: "/players", icon: Gamepad2, title: "PLAYER PROFILES", copy: "Meet the roster, factions, and the people shaping Season 3.", color: "text-primary", bg: "bg-primary/15" },
    { to: "/events", icon: CalendarDays, title: "EVENT ARCHIVE", copy: "Revisit tournaments, wars, challenges, and turning points.", color: "text-accent", bg: "bg-accent/15" },
    { to: "#wiki", icon: BookOpen, title: "UNSTABLE WIKI", copy: "Follow the characters and lore behind every alliance.", color: "text-secondary", bg: "bg-secondary/15" },
  ];

  return (
    <div className="home-page relative min-h-screen overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-56 top-[45%] h-[30rem] w-[30rem] rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-0 right-[15%] h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-primary px-4 py-2 text-primary-foreground transition-transform focus:translate-y-0">
        Skip to content
      </a>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <Header
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
          onClearNotifications={clearNotifications}
          showHero={false}
          showStatusBar={false}
        />
        <PushNotificationBanner />

        <main id="main-content" className="space-y-24 md:space-y-32">
          <HeroBanner />

          <Reveal>
            <section aria-label="Unstable SMP at a glance" className="glass-card relative overflow-hidden p-3 md:p-4">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="group rounded-2xl border border-transparent p-4 transition-all hover:border-border/70 hover:bg-muted/30 md:p-5" style={{ animationDelay: `${index * 70}ms` }}>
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

          <Reveal>
            <nav aria-label="Explore Unstable SMP" className="grid gap-4 md:grid-cols-3">
              {discoveryLinks.map((item) => {
                const content = (
                  <>
                    <div className={`mb-8 flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                      <item.icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                    <h3 className="font-mojangles text-lg text-foreground">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                    <span className={`mt-6 inline-flex items-center gap-2 text-xs ${item.color}`}>
                      EXPLORE <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </>
                );
                const classes = "glass-card-hover group p-6 md:p-7";
                return item.to.startsWith("#") ? (
                  <a key={item.title} href={item.to} className={classes}>{content}</a>
                ) : (
                  <Link key={item.title} to={item.to} className={classes}>{content}</Link>
                );
              })}
            </nav>
          </Reveal>

          <HomeChapter
            id="latest-chapter"
            number="01"
            eyebrow="THE LATEST CHAPTER"
            title="Every alliance leaves a mark."
            description="Catch up on wiki-verified developments, community updates, and the next events on the horizon."
          >
            <Reveal className="home-section"><NewsSection /></Reveal>
            <Reveal className="home-section"><EventCountdowns /></Reveal>
            <Reveal className="home-section"><WhatsNew /></Reveal>
          </HomeChapter>

          <HomeChapter
            id="creators"
            number="02"
            eyebrow="CREATOR HQ"
            title="Watch the story unfold."
            description="Follow the official voices of Unstable SMP, check live channels, and jump into the newest uploads without leaving the dashboard."
          >
            <Reveal>
              <section aria-labelledby="official-creators-title">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15"><Clapperboard className="h-5 w-5 text-primary" /></span>
                    <div>
                      <h3 id="official-creators-title" className="font-mojangles text-xl text-foreground">OFFICIAL CREATORS</h3>
                      {!loading && !error && <p className="mt-1 text-xs text-primary">● LIVE CHANNEL STATS</p>}
                    </div>
                    {loading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </div>
                  <div className="flex items-center gap-3">
                    {lastUpdated && <span className="hidden text-xs text-muted-foreground sm:inline">Updated {lastUpdated.toLocaleTimeString()}</span>}
                    <button type="button" onClick={refetch} disabled={loading} aria-label="Refresh creator statistics" className="rounded-xl border border-border/60 bg-card/60 p-2.5 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary disabled:opacity-50">
                      <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                    </button>
                  </div>
                </div>
                {error && <p role="alert" className="mb-5 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">Live channel stats are unavailable: {error}</p>}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {liveCreators.map((creator) => (
                    <LiveCreatorCard key={creator.username} {...creator} channelData={getChannelData(creator)} loading={loading} />
                  ))}
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="dashboard-creator-title" className="rounded-3xl border border-secondary/20 bg-secondary/5 p-5 md:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/15"><Wrench className="h-4 w-4 text-secondary" /></span>
                  <div>
                    <h3 id="dashboard-creator-title" className="font-mojangles text-lg text-foreground">BUILT BY THE COMMUNITY</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Meet the creator behind this dashboard.</p>
                  </div>
                </div>
                <div className="max-w-sm">
                  <LiveCreatorCard {...dashboardCreator} channelData={getChannelData(dashboardCreator)} loading={loading} />
                </div>
              </section>
            </Reveal>

            <Reveal className="home-section"><LiveStreamsSection /></Reveal>

            <Reveal>
              <section id="latest-videos" aria-labelledby="latest-videos-title" className="scroll-mt-24">
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/15"><Play className="h-5 w-5 text-destructive" /></span>
                  <div>
                    <h3 id="latest-videos-title" className="font-mojangles text-xl text-foreground">LATEST VIDEOS</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Fresh uploads from across the official creator lineup.</p>
                  </div>
                  {loading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                </div>
                <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-5">
                  {loading ? (
                    Array.from({ length: 5 }).map((_, index) => <VideoPreviewSkeleton key={index} />)
                  ) : error ? (
                    <div role="alert" className="glass-card col-span-full flex flex-col items-center p-8 text-center">
                      <Radio className="mb-3 h-8 w-8 text-destructive" />
                      <p className="text-sm text-destructive">{error}</p>
                      <Link to="/creators" className="mt-4 inline-flex items-center gap-2 text-xs text-primary hover:underline">Browse creator channels <ChevronRight className="h-3 w-3" /></Link>
                    </div>
                  ) : videos.length > 0 ? (
                    videos.slice(0, 5).map((video) => <LiveVideoPreview key={video.videoId} video={video} />)
                  ) : (
                    <p className="glass-card col-span-full p-8 text-center text-muted-foreground">No videos available yet.</p>
                  )}
                </div>
                {!loading && !error && videos.length > 0 && <MoreVideos initialVideos={videos} channelIds={channelIds} />}
              </section>
            </Reveal>
          </HomeChapter>

          <HomeChapter
            id="universe"
            number="03"
            eyebrow="EXPLORE THE UNIVERSE"
            title="Lore worth getting lost in."
            description="Trace the latest timeline entries, compare player activity, and search the community-maintained Unstable Wiki."
          >
            <div className="grid gap-8 xl:grid-cols-2">
              <Reveal className="home-section"><LoreTimeline /></Reveal>
              <Reveal className="home-section" delay={100}><StatsTrendCharts /></Reveal>
            </div>
            <Reveal className="home-section"><div id="wiki" className="scroll-mt-24"><EmbeddedWiki /></div></Reveal>
          </HomeChapter>

          <HomeChapter
            id="community"
            number="04"
            eyebrow="THE COMMUNITY"
            title="More than a spectator server."
            description="Vote on community questions, share your fan art, and join the conversation with other Unstable SMP fans."
          >
            <Reveal><DiscordBanner /></Reveal>
            <Reveal className="home-section"><CommunityPolls /></Reveal>
            <Reveal className="home-section"><FanArtGallery /></Reveal>
            <Reveal className="home-section"><HowToJoin /></Reveal>
          </HomeChapter>
        </main>

        <Reveal>
          <footer className="mt-24 border-t border-border/70 py-10 md:mt-32">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <Link to="/" className="font-mojangles text-2xl text-foreground">UNSTABLE <span className="text-primary">SMP</span></Link>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">A community dashboard for the stories, creators, players, and events of Unstable SMP.</p>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted-foreground">
                <Link to="/players" className="transition-colors hover:text-primary">Players</Link>
                <Link to="/creators" className="transition-colors hover:text-primary">Creators</Link>
                <Link to="/events" className="transition-colors hover:text-primary">Events</Link>
                <a href="#wiki" className="transition-colors hover:text-primary">Wiki</a>
                <a href="https://discord.gg/unstableevents" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">Discord</a>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-2 border-t border-border/50 pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <span>UNSTABLE SMP DASHBOARD</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="h-3 w-3 text-primary" /> Data sourced from YouTube, Fandom, and the community.</span>
            </div>
          </footer>
        </Reveal>
      </div>
    </div>
  );
};

export default Index;
