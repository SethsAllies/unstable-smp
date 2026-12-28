import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

// Mapping of creators to their social links
const creatorSocials: Record<string, {
  youtube?: string;
  twitter?: string;
  instagram?: string;
  discord?: string;
}> = {
  spokeishere: {
    youtube: "https://www.youtube.com/@Spokeishere",
    twitter: "https://twitter.com/spokeishere",
    instagram: "https://www.instagram.com/spokehere/",
    discord: "https://discord.gg/unstableevents",
  },
  parrotx2: {
    youtube: "https://www.youtube.com/@ParrotX2",
    discord: "https://discord.gg/unstableevents",
  },
  wemmbu: {
    youtube: "https://www.youtube.com/@wemmbumc",
    discord: "https://discord.gg/unstableevents",
  },
  flamefrags: {
    youtube: "https://www.youtube.com/@FlameFragsMC",
    twitter: "https://x.com/flamefrags",
    instagram: "https://www.instagram.com/flamefrags/",
    discord: "https://discord.gg/unstableevents",
  },
  alliedseth: {
    youtube: "https://www.youtube.com/@sethsallies",
    twitter: "https://x.com/alliedseth",
    discord: "https://discord.gg/unstableevents",
  },
};

export default function SocialRedirect() {
  const { username, social } = useParams<{ username: string; social: string }>();

  useEffect(() => {
    if (username && social) {
      const socials = creatorSocials[username.toLowerCase()];
      const url = socials?.[social as keyof typeof socials];
      
      if (url) {
        window.location.href = url;
      }
    }
  }, [username, social]);

  const socials = username ? creatorSocials[username.toLowerCase()] : null;
  const url = socials && social ? socials[social as keyof typeof socials] : null;

  if (!url) {
    return <Navigate to={`/creator/${username}`} replace />;
  }

  return (
    <SiteShell mainClassName="space-y-0">
      <section aria-live="polite" className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-10 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">Redirecting to {social}...</p>
      </section>
    </SiteShell>
  );
}
