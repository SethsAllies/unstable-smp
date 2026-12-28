import { BookOpen, CalendarDays, Clapperboard, Clock, Skull, Users } from "lucide-react";
import {
  CATEGORY_LABELS,
  formatWikiDate,
  latestUpdateIso,
  type CharacterStatusEntry,
  type WikiArticle,
  type WikiPlayer,
} from "@/lib/wiki";

interface CategoryVisual {
  icon: typeof BookOpen;
  badgeClass: string;
}

export function getCategoryVisual(category: string): CategoryVisual {
  switch (category) {
    case "Character":
      return { icon: Users, badgeClass: "bg-secondary/15 text-secondary" };
    case "Event":
      return { icon: CalendarDays, badgeClass: "bg-accent/15 text-accent" };
    case "Episode":
      return { icon: Clapperboard, badgeClass: "bg-primary/15 text-primary" };
    default:
      return { icon: BookOpen, badgeClass: "bg-muted text-muted-foreground" };
  }
}

interface WikiArticleCardProps {
  article: WikiArticle;
  player?: WikiPlayer;
  status?: CharacterStatusEntry;
  onOpen: () => void;
}

export function WikiArticleCard({ article, player, status, onOpen }: WikiArticleCardProps) {
  const { icon: Icon, badgeClass } = getCategoryVisual(article.category);
  const isCharacter = article.category === "Character";
  const isDeceased = isCharacter && status?.status === "deceased";

  return (
    <article
      className={`glass-card-hover group relative flex h-full flex-col overflow-hidden p-5 ${
        isDeceased ? "border-destructive/40 hover:border-destructive/60" : ""
      }`}
    >
      {article.thumbnail && (
        <div className="mb-4 aspect-video shrink-0 overflow-hidden rounded-xl bg-muted">
          <img
            src={article.thumbnail}
            alt=""
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              isDeceased ? "grayscale" : ""
            }`}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] tracking-wider ${badgeClass}`}>
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {CATEGORY_LABELS[article.category] ?? article.category}
        </span>
        {isCharacter &&
          (isDeceased ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-destructive/15 px-2.5 py-1 text-[10px] tracking-wider text-destructive">
              <Skull className="h-3 w-3" aria-hidden="true" /> DECEASED
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" /> ALIVE
            </span>
          ))}
      </div>

      <h3 className="mt-4 font-mojangles text-lg leading-snug text-foreground transition-colors group-hover:text-primary">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-4 flex-1 text-sm leading-6 text-muted-foreground">{article.summary}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/60 pt-4 text-xs text-muted-foreground">
        {player && (
          <span className="inline-flex items-center gap-2 text-foreground">
            {player.profile_image && (
              <img src={player.profile_image} alt="" className="h-5 w-5 rounded-full object-cover" />
            )}
            {player.display_name}
          </span>
        )}
        {isDeceased && status?.diedAt && (
          <span className="inline-flex items-center gap-1.5 text-destructive">
            <Skull className="h-3.5 w-3.5" aria-hidden="true" /> Died {formatWikiDate(status.diedAt)}
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Updated {formatWikiDate(latestUpdateIso(article, status))}
        </span>
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open wiki entry: ${article.title}`}
        className="absolute inset-0 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      />
    </article>
  );
}
