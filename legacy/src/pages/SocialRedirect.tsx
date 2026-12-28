import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";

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
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-muted-foreground">Redirecting to {social}...</p>
      </div>
    </div>
  );
}
