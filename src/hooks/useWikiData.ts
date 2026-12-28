import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  WIKI_API_URL,
  WIKI_STATUS_KEY,
  parseCharacterStatuses,
  parseRecentChanges,
  type WikiArticle,
  type WikiPlayer,
} from "@/lib/wiki";

export function useWikiArticles() {
  return useQuery({
    queryKey: ["wiki-articles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("wiki_articles")
        .select("*")
        .order("last_updated", { ascending: false });
      if (error) throw error;
      return (data ?? []) as WikiArticle[];
    },
    // Poll as a safety net so character deaths and wiki revisions appear without a reload.
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });
}

export function useWikiPlayers() {
  return useQuery({
    queryKey: ["wiki-players"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("players")
        .select("id, display_name, username, profile_image")
        .order("display_name", { ascending: true });
      if (error) throw error;
      return (data ?? []) as WikiPlayer[];
    },
    staleTime: 5 * 60_000,
  });
}

export function useCharacterStatuses() {
  return useQuery({
    queryKey: ["wiki-character-status"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("value")
        .eq("key", WIKI_STATUS_KEY)
        .maybeSingle();
      if (error) throw error;
      return parseCharacterStatuses(data?.value);
    },
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useWikiRecentEdits(limit = 8) {
  return useQuery({
    queryKey: ["wiki-recent-edits", limit],
    queryFn: async () => {
      const params = new URLSearchParams({
        action: "query",
        list: "recentchanges",
        rcnamespace: "0",
        rctype: "edit|new",
        rclimit: "60",
        rcprop: "title|timestamp|user|comment",
        format: "json",
        origin: "*",
      });
      const response = await fetch(`${WIKI_API_URL}?${params.toString()}`);
      if (!response.ok) throw new Error(`The wiki responded with ${response.status}.`);
      return parseRecentChanges(await response.json(), limit);
    },
    // The wiki is edited constantly, so poll it instead of waiting for a manual refresh.
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
}

export function useWikiRealtime() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel("wiki-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "wiki_articles" }, () => {
        void queryClient.invalidateQueries({ queryKey: ["wiki-articles"] });
      })
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_content", filter: `key=eq.${WIKI_STATUS_KEY}` },
        () => {
          void queryClient.invalidateQueries({ queryKey: ["wiki-character-status"] });
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [queryClient]);
}
