import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { LiveCreatorCard } from "@/components/LiveCreatorCard";
import { useYouTubeStats, CREATOR_CHANNEL_IDS } from "@/hooks/useYouTubeStats";
import { backgroundImages } from "@/data/mockData";
import { Loader2 } from "lucide-react";

// All creators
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
  const { channels, loading, error } = useYouTubeStats(channelIds);

  const channelMap = useMemo(() => {
    const map: Record<string, typeof channels[0]> = {};
    channels.forEach(channel => {
      map[channel.channelId] = channel;
      // Also map by normalized title for handle-fetched channels
      const normalizedTitle = channel.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      map[normalizedTitle] = channel;
    });
    return map;
  }, [channels]);

  // Helper to find channel data for a creator
  const getChannelData = (creator: { name: string; channelId: string }) => {
    if (channelMap[creator.channelId]) return channelMap[creator.channelId];
    const normalizedName = creator.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    return channelMap[normalizedName];
  };

  const officialCreators = allCreators.filter(c => c.isOfficial);
  const dashboardCreator = allCreators.find(c => !c.isOfficial);

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${backgroundImages[0]})` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background/95 to-background pointer-events-none" />
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 py-6 relative z-10">
        <Header />

        <div className="mt-8">
          <h1 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-lg">🎬</span>
            OFFICIAL CREATORS
            {loading && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
          </h1>
          <p className="text-muted-foreground mb-6">Click on a creator to view their profile</p>
          
          {error && (
            <p className="text-sm text-destructive mb-4">Failed to load live stats: {error}</p>
          )}
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {officialCreators.map((creator) => (
              <Link key={creator.username} to={`/creator/${creator.username}`}>
                <LiveCreatorCard 
                  {...creator}
                  channelData={getChannelData(creator)}
                  loading={loading}
                />
              </Link>
            ))}
          </div>

          {dashboardCreator && (
            <>
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-lg">🛠️</span>
                DASHBOARD CREATOR
              </h2>
              <div className="max-w-sm">
                <Link to={`/creator/${dashboardCreator.username}`}>
                  <LiveCreatorCard 
                    {...dashboardCreator}
                    channelData={getChannelData(dashboardCreator)}
                    loading={loading}
                  />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
