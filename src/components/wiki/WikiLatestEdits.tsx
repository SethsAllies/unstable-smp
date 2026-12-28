import { ExternalLink, History, RefreshCw } from "lucide-react";
import { useWikiRecentEdits } from "@/hooks/useWikiData";
import { WIKI_HOST, formatRelativeWikiTime } from "@/lib/wiki";

const recentChangesUrl = `${WIKI_HOST}/wiki/Special:RecentChanges`;

export function WikiLatestEdits() {
  const { data: edits = [], isPending, error, isFetching, refetch } = useWikiRecentEdits();

  return (
    <section aria-labelledby="wiki-latest-edits-title" className="glass-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15">
            <History className="h-4 w-4 text-primary" aria-hidden="true" />
          </span>
          <div>
            <h2 id="wiki-latest-edits-title" className="font-mojangles text-lg text-foreground">
              LATEST WIKI UPDATES
            </h2>
            <p className="text-xs text-muted-foreground">Pages just edited on the Unstable Universe wiki.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            aria-label="Refresh latest wiki updates"
            className="rounded-xl border border-border/60 bg-card/60 p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} aria-hidden="true" />
          </button>
          <a
            href={recentChangesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/60 bg-card/60 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            All changes <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {isPending ? (
        <ul className="mt-5 grid gap-2 sm:grid-cols-2" aria-label="Loading latest wiki updates">
          {Array.from({ length: 4 }).map((_, index) => (
            <li key={index} className="h-14 animate-pulse rounded-xl bg-muted/40" />
          ))}
        </ul>
      ) : error && edits.length === 0 ? (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          Live wiki updates are unavailable right now. Open the full wiki to check the newest edits.
        </p>
      ) : edits.length === 0 ? (
        <p className="mt-5 text-xs text-muted-foreground">No recent wiki edits were reported.</p>
      ) : (
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {edits.map((edit) => (
            <li key={edit.title} className="min-w-0">
              <a
                href={edit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-w-0 items-center justify-between gap-3 rounded-xl border border-border/50 bg-background/40 px-3.5 py-2.5 transition-colors hover:border-primary/40 hover:bg-muted/40"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    {edit.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                    {edit.user} · {formatRelativeWikiTime(edit.timestamp)}
                    {edit.comment ? <span className="hidden sm:inline"> · {edit.comment}</span> : null}
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-primary" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
