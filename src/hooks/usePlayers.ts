import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Player {
  id: string;
  player_id: string;
  display_name: string;
  username: string;
  role: string | null;
  team: string | null;
  tier: string | null;
  pvp_score: number | null;
  event_score: number | null;
  lore_points: number | null;
  kills: number | null;
  deaths: number | null;
  wins: number | null;
  losses: number | null;
  is_online: boolean | null;
  profile_image: string | null;
  youtube_channel_id: string | null;
  youtube_url: string | null;
  twitter_url: string | null;
  instagram_url: string | null;
  twitch_url: string | null;
  bio: string | null;
  is_creator: boolean | null;
  is_dashboard_creator: boolean | null;
  subscriber_count: string | null;
  created_at: string;
  updated_at: string;
}

export function usePlayers() {
  return useQuery({
    queryKey: ["players"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("players")
        .select("*")
        .order("pvp_score", { ascending: false });

      if (error) throw error;
      return data as Player[];
    },
  });
}

export function useCreators() {
  return useQuery({
    queryKey: ["creators"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("players")
        .select("*")
        .eq("is_creator", true)
        .order("subscriber_count", { ascending: false });

      if (error) throw error;
      return data as Player[];
    },
  });
}

export function useDashboardCreator() {
  return useQuery({
    queryKey: ["dashboard-creator"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("players")
        .select("*")
        .eq("is_dashboard_creator", true)
        .maybeSingle();

      if (error) throw error;
      return data as Player | null;
    },
  });
}

export function useUpdatePlayerFromYouTube() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ playerId, profileImage, subscriberCount }: { playerId: string; profileImage: string; subscriberCount: string }) => {
      const { error } = await supabase
        .from("players")
        .update({ profile_image: profileImage, subscriber_count: subscriberCount })
        .eq("player_id", playerId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["players"] });
      queryClient.invalidateQueries({ queryKey: ["creators"] });
    },
  });
}
