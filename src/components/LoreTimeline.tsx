import { useState, useEffect } from "react";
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

// Fallback data if DB is empty
const fallbackEvents: LoreEvent[] = [
  { id: "1", title: "The Unstable SMP Begins", description: "The server launched and players began exploring the vast world, establishing bases and forming early alliances.", event_date: "2024-01-15", category: "story", image_url: null },
  { id: "2", title: "The First Great War", description: "Tensions between factions erupted into the first major PvP conflict, reshaping the political landscape of the server.", event_date: "2024-02-20", category: "battle", image_url: null },
  { id: "3", title: "Discovery of the Ancient Temple", description: "A mysterious temple was discovered deep underground, containing powerful artifacts and cryptic lore about the world's origins.", event_date: "2024-03-10", category: "discovery", image_url: null },
  { id: "4", title: "The Alliance of Shadows", description: "Several players formed a secret alliance, working together in the shadows to influence events across the server.", event_date: "2024-04-05", category: "alliance", image_url: null },
  { id: "5", title: "The Ender Dragon Awakens", description: "The Ender Dragon was summoned prematurely, unleashing chaos across all dimensions and forcing former enemies to cooperate.", event_date: "2024-05-18", category: "battle", image_url: null },
  { id: "6", title: "Season 2 Announcement", description: "With the world forever changed, plans for the next chapter of the Unstable SMP were revealed.", event_date: "2024-06-30", category: "story", image_url: null },
];

export function LoreTimeline() {
  const [events, setEvents] = useState<LoreEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("lore_events")
        .select("*")
        .order("event_date", { ascending: true });
      setEvents(data && data.length > 0 ? data : fallbackEvents);
      setLoading(false);
    })();
  }, []);

  const displayed = showAll ? events : events.slice(0, 5);

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center"><BookOpen className="w-4 h-4 text-secondary" /></span>
        LORE TIMELINE
      </h2>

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
