import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Users, Calendar, BookOpen, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { players as mockPlayers, events as mockEvents } from "@/data/mockData";
import { CATEGORY_LABELS } from "@/lib/wiki";

interface SearchResult {
  type: "player" | "event" | "wiki";
  title: string;
  subtitle: string;
  href: string;
}

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [wikiArticles, setWikiArticles] = useState<{ id: string; title: string; category: string }[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.from("wiki_articles").select("id, title, category").then(({ data }) => {
      if (data) setWikiArticles(data);
    });
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const playerResults: SearchResult[] = mockPlayers
      .filter((p) =>
        p.displayName.toLowerCase().includes(q) ||
        p.username.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.team.toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map((p) => ({
        type: "player",
        title: p.displayName,
        subtitle: `${p.role} · ${p.team}`,
        href: "/players",
      }));

    const eventResults: SearchResult[] = mockEvents
      .filter((e) =>
        e.name.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q) ||
        e.participants.some((p) => p.toLowerCase().includes(q))
      )
      .slice(0, 5)
      .map((e) => ({
        type: "event",
        title: e.name,
        subtitle: `${e.type} · ${e.status}`,
        href: "/events",
      }));

    const wikiResults: SearchResult[] = wikiArticles
      .filter((w) =>
        w.title.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        (CATEGORY_LABELS[w.category] ?? w.category).toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map((w) => ({
        type: "wiki",
        title: w.title,
        subtitle: CATEGORY_LABELS[w.category] ?? w.category,
        href: `/wiki?article=${w.id}`,
      }));

    return [...playerResults, ...eventResults, ...wikiResults];
  }, [query, wikiArticles]);

  const handleSelect = (result: SearchResult) => {
    setOpen(false);
    setQuery("");
    navigate(result.href);
  };

  const iconMap = {
    player: <Users className="w-4 h-4 text-primary" />,
    event: <Calendar className="w-4 h-4 text-secondary" />,
    wiki: <BookOpen className="w-4 h-4 text-accent" />,
  };

  const labelMap = {
    player: "Player",
    event: "Event",
    wiki: "Wiki",
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted/50 hover:bg-muted text-muted-foreground text-sm transition-colors"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-background text-[10px] font-mono text-muted-foreground border border-border">
          ⌘K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-0 gap-0 max-w-lg [&>button]:hidden">
          <div className="flex items-center gap-2 px-4 border-b border-border">
            <Search className="w-4 h-4 text-muted-foreground shrink-0" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search players, events, wiki..."
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-12"
              autoFocus
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto p-2">
            {query.trim() === "" ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Type to search across players, events & wiki
              </p>
            ) : results.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No results for "{query}"
              </p>
            ) : (
              results.map((result, i) => (
                <button
                  key={`${result.type}-${i}`}
                  onClick={() => handleSelect(result)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted/50 text-left transition-colors"
                >
                  {iconMap[result.type]}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{result.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{result.subtitle}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground uppercase">
                    {labelMap[result.type]}
                  </span>
                </button>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
