import { useState, useEffect, useMemo } from "react";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { RELEASE_NOTES, type ChangelogEntry } from "@/data/releaseNotes";

const tagStyles: Record<ChangelogEntry["tag"], string> = {
  feature: "bg-primary/20 text-primary",
  fix: "bg-destructive/20 text-destructive",
  update: "bg-accent/20 text-accent",
  content: "bg-secondary/20 text-secondary",
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function WhatsNew() {
  const [storedEntries, setStoredEntries] = useState<ChangelogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEntries() {
      const { data, error } = await supabase
        .from("changelog_entries")
        .select("*")
        .order("published_at", { ascending: false })
        .limit(10);

      if (!error && data) {
        setStoredEntries(data as ChangelogEntry[]);
      }
      setLoading(false);
    }
    fetchEntries();
  }, []);

  const entries = useMemo(
    () =>
      [...storedEntries, ...RELEASE_NOTES]
        .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
        .slice(0, 12),
    [storedEntries],
  );

  if (loading && entries.length === 0) {
    return (
      <section className="mb-12 flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </section>
    );
  }

  if (entries.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold text-foreground tracking-wide">WHAT'S NEW</h2>
      </div>

      <div className="space-y-3">
        {entries.map((item) => (
          <div
            key={item.id}
            className="glass-card-hover p-4 flex items-start gap-4 group"
          >
            <div className="text-xs text-muted-foreground font-mono whitespace-nowrap pt-0.5 min-w-[3rem]">
              {formatDate(item.published_at)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${tagStyles[item.tag]}`}>
                  {item.tag}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors shrink-0 mt-1" />
          </div>
        ))}
      </div>
    </section>
  );
}
