import { Clock, ExternalLink, HeartPulse, Skull } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CATEGORY_LABELS,
  formatWikiDate,
  latestUpdateIso,
  type CharacterStatusEntry,
  type WikiArticle,
  type WikiPlayer,
} from "@/lib/wiki";
import { getCategoryVisual } from "@/components/wiki/WikiArticleCard";

interface WikiArticleDialogProps {
  article: WikiArticle;
  player?: WikiPlayer;
  status?: CharacterStatusEntry;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WikiArticleDialog({ article, player, status, open, onOpenChange }: WikiArticleDialogProps) {
  const { icon: Icon, badgeClass } = getCategoryVisual(article.category);
  const isCharacter = article.category === "Character";
  const isDeceased = isCharacter && status?.status === "deceased";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-border/60 bg-card/95 p-6 backdrop-blur-xl">
        {article.thumbnail && (
          <div className="aspect-video shrink-0 overflow-hidden rounded-xl bg-muted">
            <img
              src={article.thumbnail}
              alt=""
              className={`h-full w-full object-cover ${isDeceased ? "grayscale" : ""}`}
            />
          </div>
        )}

        <DialogHeader className="space-y-3 text-left">
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] tracking-wider ${badgeClass}`}>
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {CATEGORY_LABELS[article.category] ?? article.category}
            </span>
            {isCharacter && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] tracking-wider ${
                  isDeceased ? "bg-destructive/15 text-destructive" : "bg-primary/10 text-primary"
                }`}
              >
                {isDeceased ? <Skull className="h-3 w-3" aria-hidden="true" /> : <HeartPulse className="h-3 w-3" aria-hidden="true" />}
                {isDeceased ? "DECEASED" : "ALIVE"}
              </span>
            )}
          </div>
          <DialogTitle className="font-mojangles text-2xl leading-tight text-foreground">{article.title}</DialogTitle>
          <DialogDescription className="text-sm leading-6 text-muted-foreground">{article.summary}</DialogDescription>
        </DialogHeader>

        {isCharacter && (
          <section
            aria-label="Character status"
            className={`rounded-2xl border p-4 ${
              isDeceased ? "border-destructive/40 bg-destructive/10" : "border-primary/25 bg-primary/5"
            }`}
          >
            <div
              className={`flex items-center gap-2 text-xs tracking-wider ${
                isDeceased ? "text-destructive" : "text-primary"
              }`}
            >
              {isDeceased ? <Skull className="h-4 w-4" aria-hidden="true" /> : <HeartPulse className="h-4 w-4" aria-hidden="true" />}
              {isDeceased ? "CHARACTER DECEASED" : "CHARACTER ALIVE"}
            </div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {isDeceased
                ? `${article.title} died on ${formatWikiDate(status?.diedAt) || "an unknown date"}.${
                    status?.note ? ` ${status.note}` : ""
                  }`
                : `${article.title} is still alive in Unstable SMP lore. This entry updates as soon as the character dies.`}
            </p>
            {player && <p className="mt-3 text-xs text-muted-foreground">Played by {player.display_name}</p>}
          </section>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Updated {formatWikiDate(latestUpdateIso(article, status))}
          </span>
          {player && <span>Roster profile: {player.display_name}</span>}
        </div>

        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Read the full article on the Unstable Wiki
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </DialogContent>
    </Dialog>
  );
}
