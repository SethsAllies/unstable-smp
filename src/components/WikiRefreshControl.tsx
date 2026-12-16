import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles } from "lucide-react";

export function WikiRefreshControl({ onUpdated }: { onUpdated?: () => void }) {
  const { isAdmin } = useAuth();
  const client = useQueryClient();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const refresh = useMutation({
    mutationFn: async () => {
      setStatus("Connecting to the wiki…");
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Sign in as an administrator to refresh information.");
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/wiki-scraper`, {
        method: "POST", headers: {Authorization: `Bearer ${session.access_token}`, apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json"},
        body: JSON.stringify({action: "ai-refresh", query: query.trim() || undefined}),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || "Wiki refresh could not start.");
      }
      if (!response.body) throw new Error("The refresh returned no progress.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let success = false;
      let failure = "";
      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = JSON.parse(line);
        if (event.progress) setStatus(event.progress);
        if (event.error) failure = `${event.error}${event.savedRecords ? ` ${event.savedRecords} records were saved before the failure; review them before retrying.` : ""}`;
        if (event.success) {
          success = true;
          setStatus(`Updated homepage content, ${event.heroUpdated || 0} hero slides, ${event.articlesAdded + event.articlesUpdated} wiki articles, ${event.newsUpdated} news summaries, ${event.biographiesUpdated} biographies, and ${event.loreUpdated} timeline entries.`);
        }
      };
      while (true) {
        const {value, done} = await reader.read();
        buffer += decoder.decode(value, {stream: !done});
        const lines = buffer.split("\n"); buffer = lines.pop() || "";
        lines.forEach(consume);
        if (done) {consume(buffer); break;}
      }
      await client.invalidateQueries({queryKey: ["wiki-articles"]});
      await client.invalidateQueries({queryKey: ["news-articles"]});
      await client.invalidateQueries({queryKey: ["lore-events"]});
      await client.invalidateQueries({queryKey: ["player-biography"]});
      await client.invalidateQueries({queryKey: ["site-content"]});
      await client.invalidateQueries({queryKey: ["hero-slides"]});
      await client.invalidateQueries({queryKey: ["admin-hero-slides"]});
      onUpdated?.();
      if (failure) throw new Error(failure);
      if (!success) throw new Error("The refresh ended without confirmation. Review saved information before retrying.");
    },
    onError: error => setStatus(error.message),
    retry: false,
  });
  if (!isAdmin) return null;
  return <div className="glass-card p-4 mb-6 space-y-3">
    <p className="text-sm text-muted-foreground">Search the Unstable Universe wiki and update editable homepage content, hero slides, articles, news summaries, existing player biographies, and the lore timeline. Season 3 remains the current season. Uses workspace AI credits; timeline revisions are labeled separately from story dates.</p>
    <div className="flex flex-col sm:flex-row gap-3">
      <Input aria-label="Wiki refresh search" placeholder="Optional wiki topic; leave blank for recent revisions" maxLength={120} value={query} onChange={e => setQuery(e.target.value)} disabled={refresh.isPending} />
      <Button onClick={() => refresh.mutate()} disabled={refresh.isPending}><Sparkles className="w-4 h-4 mr-2" />{refresh.isPending ? "Refreshing website…" : "AI Search & Site Refresh"}</Button>
    </div>
    {status && <p role="status" className={`text-sm ${refresh.isError ? "text-destructive" : "text-muted-foreground"}`}>{status}</p>}
  </div>;
}
