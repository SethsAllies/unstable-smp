import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BookOpen, ExternalLink, Search, Skull, Users, X } from "lucide-react";
import { PageIntro, SiteShell } from "@/components/SiteShell";
import { WikiRefreshControl } from "@/components/WikiRefreshControl";
import { WikiArticleCard } from "@/components/wiki/WikiArticleCard";
import { WikiArticleDialog } from "@/components/wiki/WikiArticleDialog";
import { WikiLatestEdits } from "@/components/wiki/WikiLatestEdits";
import {
  useCharacterStatuses,
  useWikiArticles,
  useWikiPlayers,
  useWikiRealtime,
} from "@/hooks/useWikiData";
import {
  CATEGORY_LABELS,
  WIKI_CATEGORIES,
  characterStatusKey,
  findPlayerForArticle,
  formatWikiDate,
  latestUpdateIso,
  playerMentionsArticle,
  type CharacterStatusEntry,
  type WikiArticle,
  type WikiPlayer,
} from "@/lib/wiki";

const categoryTabs = [
  { key: "All", label: "All entries" },
  { key: "Character", label: "Players" },
  { key: "Event", label: "Events" },
  { key: "Episode", label: "Episodes" },
  { key: "Lore", label: "Lore" },
] as const;

type CategoryFilter = (typeof categoryTabs)[number]["key"];

const Wiki = () => {
  useWikiRealtime();
  const { data: articles = [], isPending: loading, error } = useWikiArticles();
  const { data: players = [] } = useWikiPlayers();
  const { data: statuses = {} } = useCharacterStatuses();

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get("q") ?? "");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [playerFilter, setPlayerFilter] = useState<string | null>(null);

  const playerByArticle = useMemo(() => {
    const map = new Map<string, WikiPlayer>();
    for (const article of articles) {
      if (article.category !== "Character") continue;
      const player = findPlayerForArticle(article.title, players);
      if (player) map.set(article.id, player);
    }
    return map;
  }, [articles, players]);

  const statusForArticle = useCallback(
    (article: WikiArticle): CharacterStatusEntry | undefined =>
      article.category === "Character" ? statuses[characterStatusKey(article, players)] : undefined,
    [players, statuses],
  );

  const characterPlayers = useMemo(
    () =>
      [...new Map([...playerByArticle.values()].map((player) => [player.id, player])).values()].sort((a, b) =>
        a.display_name.localeCompare(b.display_name),
      ),
    [playerByArticle],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: articles.length };
    for (const key of WIKI_CATEGORIES) counts[key] = 0;
    for (const article of articles) counts[article.category] = (counts[article.category] ?? 0) + 1;
    return counts;
  }, [articles]);

  const activePlayer = playerFilter ? players.find((player) => player.id === playerFilter) : undefined;

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return articles
      .filter((article) => {
        if (category !== "All" && article.category !== category) return false;
        if (activePlayer && !playerMentionsArticle(article, activePlayer, players)) return false;
        if (!query) return true;
        const playerName = playerByArticle.get(article.id)?.display_name.toLowerCase() ?? "";
        return (
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query) ||
          (CATEGORY_LABELS[article.category] ?? article.category).toLowerCase().includes(query) ||
          playerName.includes(query)
        );
      })
      .sort((a, b) => {
        const aTime = new Date(latestUpdateIso(a, statusForArticle(a))).getTime() || 0;
        const bTime = new Date(latestUpdateIso(b, statusForArticle(b))).getTime() || 0;
        return bTime - aTime;
      });
  }, [activePlayer, articles, category, playerByArticle, players, searchQuery, statusForArticle]);

  const deceasedCharacters = useMemo(
    () =>
      articles
        .filter((article) => statusForArticle(article)?.status === "deceased")
        .sort((a, b) => {
          const aTime = new Date(latestUpdateIso(a, statusForArticle(a))).getTime() || 0;
          const bTime = new Date(latestUpdateIso(b, statusForArticle(b))).getTime() || 0;
          return bTime - aTime;
        }),
    [articles, statusForArticle],
  );

  const selectedArticleId = searchParams.get("article") || null;
  const selectedArticle = selectedArticleId
    ? articles.find((article) => article.id === selectedArticleId) ?? null
    : null;

  const openArticle = (id: string) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set("article", id);
      return next;
    });
  };

  const closeArticle = () => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.delete("article");
      return next;
    });
  };

  const clearFilters = () => {
    setSearchQuery("");
    setCategory("All");
    setPlayerFilter(null);
  };

  const hasFilters = searchQuery.trim() !== "" || category !== "All" || playerFilter !== null;

  return (
    <SiteShell mainClassName="space-y-12">
      <PageIntro
        eyebrow="THE ARCHIVE"
        title={
          <>
            Unstable <span className="text-primary">Wiki</span>
          </>
        }
        description="Every character, event, episode, and lore entry in one place. Categorize by type, focus on a specific player like ParrotX2, and watch character entries update the moment a character dies."
        actions={
          <a
            href="https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe_Wiki"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card inline-flex items-center gap-2 px-4 py-3 text-sm text-primary transition-colors hover:bg-card/90"
          >
            Visit Full Wiki <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        }
      />

      <WikiRefreshControl />

      <section aria-label="Search and categorize wiki entries" className="glass-card space-y-5 p-4 md:p-5">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <label htmlFor="wiki-search" className="sr-only">
            Search wiki entries
          </label>
          <input
            id="wiki-search"
            type="search"
            placeholder="Search players, events, episodes, or lore..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full rounded-xl border border-border/60 bg-background/60 py-3 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-[11px] tracking-[0.16em] text-muted-foreground">CATEGORY</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Categorize wiki entries">
            {categoryTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-pressed={category === tab.key}
                onClick={() => setCategory(tab.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs tracking-wider transition-all ${
                  category === tab.key
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/15"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {tab.label}
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    category === tab.key ? "bg-primary-foreground/15" : "bg-background/60"
                  }`}
                >
                  {categoryCounts[tab.key] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {characterPlayers.length > 0 && (
          <div className="space-y-2">
            <p className="text-[11px] tracking-[0.16em] text-muted-foreground">FOCUS ON A PLAYER</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Focus on a specific player">
              <button
                type="button"
                aria-pressed={playerFilter === null}
                onClick={() => setPlayerFilter(null)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs tracking-wider transition-all ${
                  playerFilter === null
                    ? "bg-secondary text-secondary-foreground shadow-lg shadow-secondary/15"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" /> All players
              </button>
              {characterPlayers.map((player) => (
                <button
                  key={player.id}
                  type="button"
                  aria-pressed={playerFilter === player.id}
                  onClick={() => setPlayerFilter(playerFilter === player.id ? null : player.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs tracking-wider transition-all ${
                    playerFilter === player.id
                      ? "bg-secondary text-secondary-foreground shadow-lg shadow-secondary/15"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {player.profile_image && (
                    <img src={player.profile_image} alt="" className="h-4 w-4 rounded-full object-cover" />
                  )}
                  {player.display_name}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <WikiLatestEdits />

      {error && (
        <p role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          Could not load wiki entries. Reload the page to try again.
        </p>
      )}

      {deceasedCharacters.length > 0 && (
        <section
          aria-label="Fallen characters"
          className="glass-card flex flex-wrap items-center gap-x-4 gap-y-3 border-destructive/30 p-4 md:px-5"
        >
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-destructive">
            <Skull className="h-4 w-4" aria-hidden="true" /> FALLEN CHARACTERS
          </span>
          <div className="flex flex-wrap gap-2">
            {deceasedCharacters.map((article) => {
              const status = statusForArticle(article);
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => openArticle(article.id)}
                  className="rounded-lg bg-destructive/10 px-3 py-1.5 text-xs text-destructive transition-colors hover:bg-destructive/20"
                >
                  {article.title}
                  {status?.diedAt ? ` · ${formatWikiDate(status.diedAt)}` : ""}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="Loading wiki entries">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="glass-card h-64 animate-pulse bg-muted/30" />
          ))}
        </div>
      ) : error ? null : (
        <section aria-label="Wiki entries" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm text-muted-foreground">
              Showing <span className="text-foreground">{filteredArticles.length}</span> of {articles.length} entries
              {activePlayer ? (
                <>
                  {" "}
                  for <span className="text-secondary">{activePlayer.display_name}</span>
                </>
              ) : null}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
              </button>
            )}
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredArticles.map((article) => (
                <WikiArticleCard
                  key={article.id}
                  article={article}
                  player={playerByArticle.get(article.id)}
                  status={statusForArticle(article)}
                  onOpen={() => openArticle(article.id)}
                />
              ))}
            </div>
          ) : (
            <div className="glass-card flex flex-col items-center gap-3 p-10 text-center">
              <BookOpen className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
              <p className="text-sm text-muted-foreground">
                No wiki entries match these filters. Try another category or clear the search.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-xl bg-primary px-4 py-2 text-xs tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {selectedArticle && (
        <WikiArticleDialog
          article={selectedArticle}
          player={playerByArticle.get(selectedArticle.id)}
          status={statusForArticle(selectedArticle)}
          open
          onOpenChange={(open) => {
            if (!open) closeArticle();
          }}
        />
      )}
    </SiteShell>
  );
};

export default Wiki;
