import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Instagram,
  Link2,
  MessageCircle,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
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

interface SocialLink {
  name: string;
  copy: string;
  url: string;
  icon: LucideIcon;
  color: string;
  box: string;
}

export default function CreatorProfile() {
  const { username } = useParams<{ username: string }>();

  const creator = allCreators.find(
    (c) => c.username.toLowerCase() === username?.toLowerCase()
  );

  const channelIds = useMemo(() => Object.values(CREATOR_CHANNEL_IDS), []);
  const { channels, loading } = useYouTubeStats(channelIds);

  const channelData = useMemo(() => {
    if (!creator) return undefined;
    return findChannelByName(channels, creator.name);
  }, [channels, creator]);

  if (!creator) {
    return <Navigate to="/players" replace />;
  }

  const socialLinks: SocialLink[] = [];
  if (creator.youtube) {
    socialLinks.push({ name: "YouTube", copy: "Uploads, episodes, and live streams", url: creator.youtube, icon: Youtube, color: "text-destructive", box: "bg-destructive/15" });
  }
  if (creator.twitter) {
    socialLinks.push({ name: "Twitter / X", copy: "Updates and announcements", url: creator.twitter, icon: Twitter, color: "text-neon-blue", box: "bg-neon-blue/15" });
  }
  if (creator.instagram) {
    socialLinks.push({ name: "Instagram", copy: "Behind-the-scenes posts", url: creator.instagram, icon: Instagram, color: "text-neon-pink", box: "bg-neon-pink/15" });
  }
  if (creator.discord) {
    socialLinks.push({ name: "Discord", copy: "Join the community server", url: creator.discord, icon: MessageCircle, color: "text-primary", box: "bg-primary/15" });
  }
  if (creator.extraLinks) {
    for (const link of creator.extraLinks) {
      socialLinks.push({ name: link.name, copy: "More from this creator", url: link.url, icon: Link2, color: "text-secondary", box: "bg-secondary/15" });
    }
  }

  return (
    <SiteShell>
      <PageIntro
        eyebrow={creator.role.toUpperCase()}
        title={creator.name}
        description={`@${creator.username} is one of the voices behind Unstable SMP. Here is their live channel activity and everywhere else to find them.`}
        actions={
          <Link
            to="/creators"
            className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-card/60 px-4 py-2.5 text-xs text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            ALL CREATORS
          </Link>
        }
      />

      <PageChapter
        id="channel-stats"
        number="01"
        eyebrow="LIVE CHANNEL STATS"
        title="Channel at a glance."
        description="Subscriber counts and total views are pulled directly from YouTube and refresh with the official creator lineup."
      >
        <Reveal>
          <div className="max-w-sm">
            <LiveCreatorCard
              {...creator}
              channelData={channelData}
              loading={loading}
            />
          </div>
        </Reveal>
      </PageChapter>

      {socialLinks.length > 0 && (
        <PageChapter
          id="social-links"
          number="02"
          eyebrow="SOCIAL CHANNELS"
          title="Find them elsewhere."
          description="Every official channel and link for this creator, in one place."
        >
          <Reveal>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {socialLinks.map((link) => (
                <a
                  key={`${link.name}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-hover group p-6 md:p-7"
                >
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl ${link.box} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                    <link.icon className={`h-6 w-6 ${link.color}`} aria-hidden="true" />
                  </div>
                  <h3 className="font-mojangles text-lg text-foreground">{link.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{link.copy}</p>
                  <span className={`mt-6 inline-flex items-center gap-2 text-xs ${link.color}`}>
                    OPEN <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </PageChapter>
      )}
    </SiteShell>
  );
}
