import { useState } from "react";
import { useEvents, SMPEvent } from "@/hooks/useEvents";
import { PageChapter, PageIntro, SiteShell } from "@/components/SiteShell";
import { Reveal } from "@/components/Reveal";
import {
  Calendar,
  Zap,
  Trophy,
  Clock,
  Users,
  Gift,
  ExternalLink,
  Loader2,
  RefreshCw,
  Youtube,
  Radio,
  Search,
} from "lucide-react";

const typeColors = {
  PvP: "bg-destructive/15 text-destructive border-destructive/30",
  Lore: "bg-primary/15 text-primary border-primary/30",
  Challenge: "bg-secondary/15 text-secondary border-secondary/30",
  Tournament: "bg-accent/15 text-accent border-accent/30",
};

const statusColors = {
  Live: "bg-destructive text-destructive-foreground",
  Upcoming: "bg-primary text-primary-foreground",
  Completed: "bg-muted text-muted-foreground",
};

function getTimeUntil(dateStr: string): string {
  const eventDate = new Date(dateStr);
  const now = new Date();
  const diff = eventDate.getTime() - now.getTime();

  if (diff <= 0) return "Now";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 0) return `${days}d ${hours}h`;
  return `${hours}h`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface EventCardProps {
  event: SMPEvent;
  variant: "live" | "upcoming" | "completed";
}

function EventCard({ event, variant }: EventCardProps) {
  return (
    <article className={`glass-card-hover flex h-full flex-col p-6 ${variant === "completed" ? "opacity-90 hover:opacity-100" : ""}`}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] tracking-wider ${statusColors[event.status]}`}>
            {variant === "live" ? (
              <>
                <Radio className="h-3 w-3" aria-hidden="true" /> LIVE
              </>
            ) : variant === "upcoming" ? (
              getTimeUntil(event.date)
            ) : (
              "ENDED"
            )}
          </span>
          <span className="text-xs text-muted-foreground">{formatDate(event.date)}</span>
          {event.source === "youtube" && (
            <Youtube className="h-3.5 w-3.5 text-destructive" aria-label="Sourced from YouTube" />
          )}
        </div>
        <span className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs ${typeColors[event.type]}`}>
          {event.type}
        </span>
      </div>

      <h3 className="font-mojangles text-lg leading-snug text-foreground">{event.name}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{event.description}</p>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Users className="h-4 w-4" aria-hidden="true" />
          <span>{event.participants.length} participants</span>
        </div>
        <div className="flex items-center gap-1.5 text-accent">
          <Gift className="h-4 w-4" aria-hidden="true" />
          <span>{event.rewards}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {event.participants.slice(0, 5).map((participant) => (
          <span key={participant} className="rounded-lg bg-muted/50 px-2 py-1 text-xs text-foreground">
            {participant}
          </span>
        ))}
        {event.participants.length > 5 && (
          <span className="rounded-lg bg-muted/50 px-2 py-1 text-xs text-muted-foreground">
            +{event.participants.length - 5} more
          </span>
        )}
      </div>

      {variant === "completed" && event.winners.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/50 pt-4">
          <Trophy className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="text-xs text-muted-foreground">Winner</span>
          <span className="text-sm text-primary">{event.winners.join(", ")}</span>
        </div>
      )}

      {event.videoId && (
        <a
          href={`https://www.youtube.com/watch?v=${event.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-xs text-primary transition-colors hover:text-primary/80"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          WATCH ON YOUTUBE
        </a>
      )}
    </article>
  );
}

export default function Events() {
  const { liveEvents, upcomingEvents, completedEvents, loading, error, refetch } = useEvents();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);

  const filterEvents = (events: SMPEvent[]) =>
    events.filter((event) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        event.name.toLowerCase().includes(query) ||
        event.participants.some((participant) => participant.toLowerCase().includes(query)) ||
        event.winners.some((winner) => winner.toLowerCase().includes(query));
      const matchesType = !typeFilter || event.type === typeFilter;
      return matchesSearch && matchesType;
    });

  const filteredLive = filterEvents(liveEvents);
  const filteredUpcoming = filterEvents(upcomingEvents);
  const filteredCompleted = filterEvents(completedEvents);
  const eventTypes = ["PvP", "Lore", "Challenge", "Tournament"];

  const stats = [
    { label: "LIVE NOW", value: liveEvents.length, icon: Zap, iconClass: "text-destructive", boxClass: "bg-destructive/15" },
    { label: "UPCOMING", value: upcomingEvents.length, icon: Clock, iconClass: "text-primary", boxClass: "bg-primary/15" },
    { label: "COMPLETED", value: completedEvents.length, icon: Trophy, iconClass: "text-accent", boxClass: "bg-accent/15" },
  ];

  const hasNoResults =
    !loading &&
    filteredLive.length === 0 &&
    filteredUpcoming.length === 0 &&
    filteredCompleted.length === 0;

  const liveChapterNumber = filteredLive.length > 0 ? "01" : null;
  const upcomingChapterNumber = `0${1 + (liveChapterNumber ? 1 : 0)}`;
  const completedChapterNumber = `0${1 + (liveChapterNumber ? 1 : 0) + (filteredUpcoming.length > 0 ? 1 : 0)}`;

  return (
    <SiteShell>
      <PageIntro
        eyebrow="EVENT ARCHIVE"
        title={<>Every <span className="text-primary">Event</span></>}
        description="Track all Unstable SMP events in real-time via YouTube and Fandom Wiki. Revisit tournaments and wars, follow the countdown to what is next, and never miss a live chapter."
        actions={
          <button
            type="button"
            onClick={refetch}
            disabled={loading}
            aria-label="Refresh events"
            className="rounded-xl border border-border/60 bg-card/60 p-2.5 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        }
      />

      {error && (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </p>
      )}

      <Reveal>
        <section aria-label="Events at a glance" className="glass-card relative overflow-hidden p-3 md:p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="group rounded-2xl border border-transparent p-4 transition-all hover:border-border/70 hover:bg-muted/30 md:p-5">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.boxClass} transition-transform group-hover:-rotate-6 group-hover:scale-110`}>
                    <stat.icon className={`h-5 w-5 ${stat.iconClass}`} />
                  </div>
                  <div>
                    <p className="font-mojangles text-3xl leading-none text-foreground">{stat.value}</p>
                    <p className="mt-1.5 text-[10px] tracking-wider text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-label="Search and filter events" className="glass-card p-4 md:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="event-search" className="sr-only">Search events</label>
              <input
                id="event-search"
                type="search"
                placeholder="Search events by title, participant, or winner..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-border/60 bg-background/60 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by event type">
              {eventTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={typeFilter === type}
                  onClick={() => setTypeFilter(typeFilter === type ? null : type)}
                  className={`rounded-xl px-4 py-2.5 text-xs tracking-wider transition-all ${
                    typeFilter === type
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/15"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {loading && liveEvents.length === 0 && upcomingEvents.length === 0 && (
        <div className="flex items-center justify-center gap-3 py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <span className="text-sm text-muted-foreground">Loading events...</span>
        </div>
      )}

      {filteredLive.length > 0 && (
        <PageChapter
          id="live-events"
          number={liveChapterNumber ?? "01"}
          eyebrow="HAPPENING NOW"
          title="Live right now."
          description="Events currently unfolding on the server. Jump in before the chapter closes."
        >
          <Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredLive.map((event) => (
                <EventCard key={event.id} event={event} variant="live" />
              ))}
            </div>
          </Reveal>
        </PageChapter>
      )}

      {filteredUpcoming.length > 0 && (
        <PageChapter
          id="upcoming-events"
          number={upcomingChapterNumber}
          eyebrow="UPCOMING EVENTS"
          title="Next on the timeline."
          description="Scheduled tournaments, wars, and lore beats with countdowns so you know exactly when to tune in."
        >
          <Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredUpcoming.map((event) => (
                <EventCard key={event.id} event={event} variant="upcoming" />
              ))}
            </div>
          </Reveal>
        </PageChapter>
      )}

      {filteredCompleted.length > 0 && (
        <PageChapter
          id="past-events"
          number={completedChapterNumber}
          eyebrow="PAST EVENTS"
          title="Chapters already written."
          description="Every finished event, who won it, and the video that captured it."
        >
          <Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredCompleted.map((event) => (
                <EventCard key={event.id} event={event} variant="completed" />
              ))}
            </div>
          </Reveal>
        </PageChapter>
      )}

      {hasNoResults && (
        <div className="glass-card flex flex-col items-center gap-3 p-10 text-center">
          <Calendar className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">
            {searchQuery ? `No events found matching "${searchQuery}"` : "No events to show right now."}
          </p>
        </div>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Event data sourced from{" "}
        <a
          href="https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Unstable Universe Wiki
        </a>{" "}
        and YouTube creator channels.
      </p>
    </SiteShell>
  );
}
