import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface SMPEvent {
  id: string;
  name: string;
  type: "PvP" | "Lore" | "Challenge" | "Tournament";
  date: string;
  participants: string[];
  winners: string[];
  description: string;
  rewards: string;
  status: "Upcoming" | "Live" | "Completed";
  videoId?: string;
  source?: "youtube" | "wiki" | "manual";
}

// Known Unstable SMP events with their YouTube video IDs for tracking
const KNOWN_EVENTS: SMPEvent[] = [
  {
    id: "season2-premiere",
    name: "Season 2 Premiere - The Forgotten Dimension",
    type: "Lore",
    date: "2026-01-15",
    participants: ["SpokeIsHere", "ParrotX2", "Wemmbu", "FlameFrags", "Seth"],
    winners: [],
    description: "The official start of Season 2 - Exploring dimensions beyond the known world",
    rewards: "Season 2 Exclusive Items",
    status: "Upcoming",
    source: "manual",
  },
  {
    id: "training-arc",
    name: "I Secretly Got Trained By My Minecraft Killer",
    type: "Lore",
    date: "2026-01-06",
    participants: ["SpokeIsHere", "ParrotX2", "ItzRealMe"],
    winners: [],
    description: "Training with the world's best player - Latest episode",
    rewards: "Advanced PvP Skills",
    status: "Live",
    videoId: "ji_ljyIrGxg",
    source: "youtube",
  },
  {
    id: "first-king",
    name: "The First King Election",
    type: "Tournament",
    date: "2026-01-20",
    participants: ["LettuceK", "SpokeIsHere", "ParrotX2", "Wemmbu", "FlameFrags"],
    winners: [],
    description: "The crown awaits - Who will become the first King of Unstable SMP?",
    rewards: "Crown of Unstable + King Title",
    status: "Upcoming",
    videoId: "Oa0tqKHb4VA",
    source: "youtube",
  },
  {
    id: "revenge-arc",
    name: "Revenge of the Exiled",
    type: "PvP",
    date: "2026-01-25",
    participants: ["FlameFrags", "The Mafia", "Crimson Alliance"],
    winners: [],
    description: "FlameFrags returns from exile to challenge those who betrayed him",
    rewards: "Territory Control + Redemption",
    status: "Upcoming",
    videoId: "zCqJWe1dczo",
    source: "youtube",
  },
  {
    id: "mafia-war-2",
    name: "The Second Mafia War",
    type: "PvP",
    date: "2026-02-01",
    participants: ["The Mafia", "LAW", "Crimson Alliance", "Shadow Council"],
    winners: [],
    description: "All factions clash in the ultimate battle for control",
    rewards: "Server Dominance + 2000 PvP Points",
    status: "Upcoming",
    source: "manual",
  },
  {
    id: "forgotten-dimension",
    name: "Escape from the Forgotten Dimension",
    type: "Challenge",
    date: "2026-01-10",
    participants: ["SpokeIsHere", "ParrotX2"],
    winners: [],
    description: "Navigating the mysterious dimension discovered in Season 2 teaser",
    rewards: "Dimensional Artifacts",
    status: "Upcoming",
    videoId: "AUcJWUH4d1E",
    source: "youtube",
  },
];

// Historical completed events
const COMPLETED_EVENTS: SMPEvent[] = [
  {
    id: "first-war",
    name: "The First War",
    type: "PvP",
    date: "2025-11-20",
    participants: ["The Mafia", "LAW", "Crimson Alliance"],
    winners: ["Crimson Alliance"],
    description: "The Mafia grew too powerful, destroying every civilization. The resistance fights back.",
    rewards: "Territory Control + 1000 PvP Points",
    status: "Completed",
    videoId: "AUcJWUH4d1E",
    source: "youtube",
  },
  {
    id: "doomsday",
    name: "Doomsday Event - End of Season 1",
    type: "PvP",
    date: "2025-11-15",
    participants: ["The Mafia", "Resistance"],
    winners: ["Resistance"],
    description: "Season 1 Finale - Taking down the Invisible Mafia once and for all",
    rewards: "Stasis Chamber Access",
    status: "Completed",
    source: "youtube",
  },
  {
    id: "secret-bases",
    name: "Secret Base Infiltration",
    type: "Challenge",
    date: "2025-10-28",
    participants: ["ParrotX2", "AshSwag"],
    winners: ["ParrotX2"],
    description: "ParrotX2 infiltrates and traps the most secure bases on the server",
    rewards: "Master Infiltrator Title",
    status: "Completed",
    videoId: "wgjRZCbGDjM",
    source: "youtube",
  },
];

export interface UseEventsResult {
  events: SMPEvent[];
  liveEvents: SMPEvent[];
  upcomingEvents: SMPEvent[];
  completedEvents: SMPEvent[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useEvents(): UseEventsResult {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [youtubeVideos, setYoutubeVideos] = useState<any[]>([]);

  const fetchYouTubeVideos = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.functions.invoke("youtube-api", {
        body: {
          action: "getLatestVideos",
          channelIds: [
            "@Spokeishere",
            "@ParrotX2",
            "@wemmbumc",
            "@FlameFragsMC",
            "@sethsallies",
          ],
        },
      });

      if (error) {
        console.error("Error fetching YouTube videos:", error);
        setError("Failed to fetch live data");
      } else if (data?.videos) {
        setYoutubeVideos(data.videos);
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchYouTubeVideos();
    // Refresh every 5 minutes
    const interval = setInterval(fetchYouTubeVideos, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Combine and process events with real-time YouTube data
  const processedEvents = useMemo(() => {
    const now = new Date();
    const allEvents = [...KNOWN_EVENTS, ...COMPLETED_EVENTS];

    return allEvents.map((event) => {
      const eventDate = new Date(event.date);
      
      // Check if there's a matching recent YouTube video (within 24 hours)
      const matchingVideo = youtubeVideos.find((video) => {
        if (!event.videoId) return false;
        return video.videoId === event.videoId;
      });

      // Check for new videos from creators that might indicate live events
      const isRecentVideo = matchingVideo && 
        new Date(matchingVideo.publishedAt).getTime() > now.getTime() - 24 * 60 * 60 * 1000;

      // Determine status based on date and video activity
      let status: "Upcoming" | "Live" | "Completed" = event.status;
      
      if (event.status !== "Completed") {
        const timeDiff = eventDate.getTime() - now.getTime();
        const hoursUntil = timeDiff / (1000 * 60 * 60);
        
        if (isRecentVideo || (hoursUntil <= 0 && hoursUntil > -24)) {
          status = "Live";
        } else if (hoursUntil > 0) {
          status = "Upcoming";
        } else if (hoursUntil <= -24) {
          status = "Completed";
        }
      }

      return {
        ...event,
        status,
        // Add video data if available
        ...(matchingVideo && {
          thumbnail: matchingVideo.thumbnail,
          viewCount: matchingVideo.viewCount,
        }),
      };
    });
  }, [youtubeVideos]);

  const liveEvents = useMemo(
    () => processedEvents.filter((e) => e.status === "Live"),
    [processedEvents]
  );

  const upcomingEvents = useMemo(
    () => processedEvents
      .filter((e) => e.status === "Upcoming")
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [processedEvents]
  );

  const completedEvents = useMemo(
    () => processedEvents
      .filter((e) => e.status === "Completed")
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [processedEvents]
  );

  return {
    events: processedEvents,
    liveEvents,
    upcomingEvents,
    completedEvents,
    loading,
    error,
    refetch: fetchYouTubeVideos,
  };
}
