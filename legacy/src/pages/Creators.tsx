import { useMemo } from "react";
import { Clapperboard, Loader2, RefreshCw, Wrench } from "lucide-react";
import { PageChapter, PageIntro, SiteShell } from "@/components/SiteShell";
import { LiveCreatorCard } from "@/components/LiveCreatorCard";
import { Reveal } from "@/components/Reveal";
import { useYouTubeStats, CREATOR_CHANNEL_IDS, findChannelByName } from "@/hooks/useYouTubeStats";

const allCreators = [
  {
    name: "SpokeIsHere",
    username: "spokeishere",
    channelId: CREATOR_CHANNEL_IDS.SpokeIsHere,
    youtube: "https://www.youtube.com/@Spokeishere",
    twitter: "https://twitter.com/spokeishere",
    instagram: "https://www.instagram.com/spokehere/",
    role: "SMP Founder",
    isOfficial: true,
  },
  {
    name: "ParrotX2",
    username: "parrotx2",
    channelId: CREATOR_CHANNEL_IDS.ParrotX2,
    youtube: "https://www.youtube.com/@ParrotX2",
    role: "Content Creator",
    isOfficial: true,
  },
  {
    name: "Wemmbu",
    username: "wemmbu",
    channelId: CREATOR_CHANNEL_IDS.Wemmbu,
    youtube: "https://www.youtube.com/@wemmbumc",
    role: "Lore Master",
    isOfficial: true,
  },
  {
    name: "FlameFrags",
    username: "flamefrags",
    channelId: CREATOR_CHANNEL_IDS.FlameFrags,
    youtube: "https://www.youtube.com/@FlameFragsMC",
    twitter: "https://x.com/flamefrags",
    instagram: "https://www.instagram.com/flamefrags/",
    role: "PvP Champion",
    isOfficial: true,
  },
  {
    name: "Seth",
    username: "alliedseth",
    channelId: CREATOR_CHANNEL_IDS.Seth,
    youtube: "https://www.youtube.com/@sethsallies",
    twitter: "https://x.com/alliedseth",
    role: "Dashboard Creator",
    isOfficial: false,
  },
];

export default function Creators() {
  const channelIds = useMemo(() => Object.values(CREATOR_CHANNEL_IDS), []);
  const { channels, loading, error, refetch, lastUpdated } = useYouTubeStats(channelIds);

  const getChannelData = (creator: { name: string; channelId: string }) => {
    return findChannelByName(channels, creator.name);
  };

  const officialCreators = allCreators.filter((creator) => creator.isOfficial);
  const dashboardCreator = allCreators.find((creator) => !creator.isOfficial);

  return (
    <SiteShell>
      <PageIntro
        eyebrow="CREATOR HQ"
        title={<>Official <span className="text-primary">Creators</span></>}
        description="Follow the official voices of Unstable SMP. Open any creator profile to see live channel statistics, uploads, and social links."
        actions={
          <div className="flex items-center gap-3">
            {lastUpdated && (
              <span className="hidden text-xs text-muted-foreground sm:inline">
                Updated {lastUpdated.toLocaleTimeString()}
              </span>
            )}
            <button
              type="button"
              onClick={refetch}
              disabled={loading}
              aria-label="Refresh creator statistics"
              className="rounded-xl border border-border/60 bg-card/60 p-2.5 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        }
      />

      {error && (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          Live channel stats are unavailable: {error}
        </p>
      )}

      <PageChapter
        id="official"
        number="01"
        eyebrow="THE LINEUP"
        title="The official lineup."
        description="Every official creator on Unstable SMP, ranked by nothing but their own channel stats — pulled live from YouTube."
      >
        <Reveal>
          <section aria-labelledby="official-creators-title">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                  <Clapperboard className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <h3 id="official-creators-title" className="font-mojangles text-xl text-foreground">OFFICIAL CREATORS</h3>
                  {!loading && !error && <p className="mt-1 text-xs text-primary">● LIVE CHANNEL STATS</p>}
                </div>
                {loading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {officialCreators.map((creator) => (
                <LiveCreatorCard
                  key={creator.username}
                  {...creator}
                  channelData={getChannelData(creator)}
                  loading={loading}
                  profileTo={`/creator/${creator.username}`}
                />
              ))}
            </div>
          </section>
        </Reveal>
      </PageChapter>

      {dashboardCreator && (
        <PageChapter
          id="community-built"
          number="02"
          eyebrow="COMMUNITY BUILT"
          title="Built by the community."
          description="Meet the creator behind this dashboard, and see what else they are working on."
        >
          <Reveal>
            <section aria-labelledby="dashboard-creator-title" className="rounded-3xl border border-secondary/20 bg-secondary/5 p-5 md:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/15">
                  <Wrench className="h-4 w-4 text-secondary" />
                </span>
                <div>
                  <h3 id="dashboard-creator-title" className="font-mojangles text-lg text-foreground">DASHBOARD CREATOR</h3>
                  <p className="mt-1 text-xs text-muted-foreground">The person maintaining the Unstable SMP dashboard.</p>
                </div>
              </div>
              <div className="max-w-sm">
                <LiveCreatorCard
                  {...dashboardCreator}
                  channelData={getChannelData(dashboardCreator)}
                  loading={loading}
                  profileTo={`/creator/${dashboardCreator.username}`}
                />
              </div>
            </section>
          </Reveal>
        </PageChapter>
      )}
    </SiteShell>
  );
}
