import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { format } from "date-fns";

interface LoreEvent {
  id: string;
  title: string;
  description: string;
  event_date: string;
  category: string;
  image_url: string | null;
}

const categoryColors: Record<string, string> = {
  story: "bg-primary/20 text-primary border-primary/30",
  battle: "bg-destructive/20 text-destructive border-destructive/30",
  discovery: "bg-accent/20 text-accent border-accent/30",
  alliance: "bg-secondary/20 text-secondary border-secondary/30",
};

export function LoreTimeline() {
  const { data: events = [], isPending: loading, error } = useQuery({
    queryKey: ["lore-events"],
    queryFn: async () => {
      const { data, error } = await supabase.from("lore_events").select("*").order("event_date", { ascending: false }).order("id").limit(100);
      if (error) throw error;
      return data as LoreEvent[];
    },
  });
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? events : events.slice(0, 5);

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center"><BookOpen className="w-4 h-4 text-secondary" /></span>
        LORE TIMELINE
      </h2>

      {error && <p role="alert" className="text-destructive">Could not load the lore timeline.</p>}
      {!loading && !error && events.length === 0 && <p className="text-muted-foreground">No verified lore entries yet.</p>}
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass-card p-6 animate-pulse h-20" />
          ))}
        </div>
      ) : (
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-6">
            {displayed.map((event, index) => (
              <div
                key={event.id}
                className="relative pl-12 md:pl-16 cursor-pointer group"
                onClick={() => setExpanded(expanded === event.id ? null : event.id)}
              >
                {/* Timeline dot */}
                <div className={`absolute left-2.5 md:left-4.5 top-2 w-3 h-3 rounded-full border-2 ${
                  categoryColors[event.category]?.split(" ")[0] || "bg-primary/20"
                } border-background ring-2 ring-border group-hover:ring-primary/50 transition-all`} />

                <div className="glass-card-hover p-4 md:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${categoryColors[event.category] || "bg-muted text-muted-foreground border-border"}`}>
                          {event.category.toUpperCase()}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(event.event_date), "MMM d, yyyy")}
                        </span>
                      </div>
                      <h3 className="font-bold text-foreground text-sm md:text-base">{event.title}</h3>
                    </div>
                    {expanded === event.id ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                    )}
                  </div>

                  {expanded === event.id && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-sm text-muted-foreground leading-relaxed">{event.description}</p>
                      {event.image_url && (
                        <img src={event.image_url} alt={event.title} className="mt-3 rounded-lg max-h-48 object-cover" />
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {events.length > 5 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-4 ml-12 md:ml-16 text-sm text-primary hover:underline"
            >
              {showAll ? "Show less" : `Show all ${events.length} events`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
