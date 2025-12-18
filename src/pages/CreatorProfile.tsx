import { useParams, Navigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { LiveCreatorCard } from "@/components/LiveCreatorCard";
import { useYouTubeStats, CREATOR_CHANNEL_IDS } from "@/hooks/useYouTubeStats";
import { useMemo } from "react";
import { Youtube, Twitter, Instagram, ExternalLink } from "lucide-react";
import { backgroundImages } from "@/data/mockData";

// All creators data
const allCreators = [
  {
    name: "SpokeIsHere",
    username: "spokeishere",
    channelId: CREATOR_CHANNEL_IDS.SpokeIsHere,
    youtube: "https://www.youtube.com/@Spokeishere",
    twitter: "https://twitter.com/spokeishere",
    instagram: "https://www.instagram.com/spokehere/",
    discord: "https://discord.gg/unstableevents",
    role: "SMP Founder",
  },
  {
    name: "ParrotX2",
    username: "parrotx2",
    channelId: CREATOR_CHANNEL_IDS.ParrotX2,
    youtube: "https://www.youtube.com/@ParrotX2",
    discord: "https://discord.gg/unstableevents",
    role: "Content Creator",
  },
  {
    name: "Wemmbu",
    username: "wemmbu",
    channelId: CREATOR_CHANNEL_IDS.Wemmbu,
    youtube: "https://www.youtube.com/@wemmbumc",
    discord: "https://discord.gg/unstableevents",
    role: "Lore Master",
  },
  {
    name: "FlameFrags",
    username: "flamefrags",
    channelId: CREATOR_CHANNEL_IDS.FlameFrags,
    youtube: "https://www.youtube.com/@FlameFragsMC",
    twitter: "https://x.com/flamefrags",
    instagram: "https://www.instagram.com/flamefrags/",
    discord: "https://discord.gg/unstableevents",
    role: "PvP Champion",
  },
  {
    name: "Seth",
    username: "alliedseth",
    channelId: CREATOR_CHANNEL_IDS.Seth,
    youtube: "https://www.youtube.com/@sethsallies",
    twitter: "https://x.com/alliedseth",
    discord: "https://discord.gg/unstableevents",
    role: "Dashboard Creator",
    extraLinks: [
      { name: "Linktree", url: "https://guns.lol/alliedseth" },
      { name: "Bio", url: "https://seth.spook.bio" },
    ],
  },
];

export default function CreatorProfile() {
  const { username } = useParams<{ username: string }>();
  
  const creator = allCreators.find(
    (c) => c.username.toLowerCase() === username?.toLowerCase()
  );

  const channelIds = useMemo(() => 
    Object.values(CREATOR_CHANNEL_IDS), 
    []
  );
  const { channels, loading } = useYouTubeStats(channelIds);
  
  // Find channel data by matching normalized name
  const channelData = useMemo(() => {
    if (!creator) return undefined;
    const normalizedName = creator.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    return channels.find(c => {
      const normalizedTitle = c.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      return c.channelId === creator.channelId || normalizedTitle.includes(normalizedName) || normalizedName.includes(normalizedTitle);
    });
  }, [channels, creator]);

  if (!creator) {
    return <Navigate to="/players" replace />;
  }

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

        <div className="max-w-2xl mx-auto mt-8">
          <LiveCreatorCard
            {...creator}
            channelData={channelData}
            loading={loading}
          />

          {/* Social Links */}
          <div className="mt-8 glass-card p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Social Links</h2>
            <div className="grid gap-3">
              {creator.youtube && (
                <a
                  href={creator.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-destructive/10 hover:bg-destructive/20 rounded-lg transition-colors"
                >
                  <Youtube className="w-5 h-5 text-destructive" />
                  <span className="text-foreground">YouTube</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
                </a>
              )}
              {creator.twitter && (
                <a
                  href={creator.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-neon-blue/10 hover:bg-neon-blue/20 rounded-lg transition-colors"
                >
                  <Twitter className="w-5 h-5 text-neon-blue" />
                  <span className="text-foreground">Twitter/X</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
                </a>
              )}
              {creator.instagram && (
                <a
                  href={creator.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-neon-pink/10 hover:bg-neon-pink/20 rounded-lg transition-colors"
                >
                  <Instagram className="w-5 h-5 text-neon-pink" />
                  <span className="text-foreground">Instagram</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
                </a>
              )}
              {creator.discord && (
                <a
                  href={creator.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                >
                  <span className="text-lg">💬</span>
                  <span className="text-foreground">Discord</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
                </a>
              )}
              {creator.extraLinks?.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-secondary/10 hover:bg-secondary/20 rounded-lg transition-colors"
                >
                  <span className="text-lg">🔗</span>
                  <span className="text-foreground">{link.name}</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
