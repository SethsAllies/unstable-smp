import { useState } from "react";
import { Header } from "@/components/Header";

import { useEvents, SMPEvent } from "@/hooks/useEvents";
import { backgroundImages } from "@/data/mockData";
import { 
  Calendar, 
  Zap, 
  Trophy, 
  Clock, 
  Users, 
  Gift, 
  ChevronRight, 
  ExternalLink,
  Loader2,
  RefreshCw,
  Youtube,
  Radio,
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";

const typeColors = {
  PvP: "bg-destructive/20 text-destructive border-destructive/30",
  Lore: "bg-primary/20 text-primary border-primary/30",
  Challenge: "bg-secondary/20 text-secondary border-secondary/30",
  Tournament: "bg-accent/20 text-accent border-accent/30",
};

const statusColors = {
  Live: "bg-destructive text-destructive-foreground animate-pulse",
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
  return new Date(dateStr).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
}

interface EventCardProps {
  event: SMPEvent;
  variant: "live" | "upcoming" | "completed";
}

function EventCard({ event, variant }: EventCardProps) {
  const borderColor = variant === "live" 
    ? "border-destructive" 
    : variant === "upcoming" 
    ? "border-primary" 
    : "border-muted";

  return (
    <div className={`glass-card-hover p-6 border-l-4 ${borderColor} ${variant === "completed" ? "opacity-80 hover:opacity-100 transition-opacity" : ""}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex px-2 py-1 rounded-full text-xs font-bold ${statusColors[event.status]}`}>
              {variant === "live" ? <><Radio className="w-3 h-3 inline" /> LIVE</> : variant === "upcoming" ? getTimeUntil(event.date) : "ENDED"}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatDate(event.date)}
            </span>
            {event.source === "youtube" && (
              <Youtube className="w-3 h-3 text-destructive" />
            )}
          </div>
          <h3 className="text-lg font-bold text-foreground">{event.name}</h3>
        </div>
        <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${typeColors[event.type]}`}>
          {event.type}
        </span>
      </div>
      
      <p className="text-muted-foreground mb-4">{event.description}</p>
      
      <div className="flex flex-wrap gap-4 text-sm mb-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>{event.participants.length} participants</span>
        </div>
        <div className="flex items-center gap-2 text-accent">
          <Gift className="w-4 h-4" />
          <span>{event.rewards}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {event.participants.slice(0, 5).map((participant) => (
          <span key={participant} className="px-2 py-1 bg-muted/50 rounded text-xs text-foreground">
            {participant}
          </span>
        ))}
        {event.participants.length > 5 && (
          <span className="px-2 py-1 bg-muted/50 rounded text-xs text-muted-foreground">
            +{event.participants.length - 5} more
          </span>
        )}
      </div>

      {variant === "completed" && event.winners.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-1">Winner</p>
          <p className="text-lg font-bold text-primary">🏆 {event.winners.join(", ")}</p>
        </div>
      )}

      {event.videoId && (
        <a 
          href={`https://www.youtube.com/watch?v=${event.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Watch on YouTube
        </a>
      )}
    </div>
  );
}

export default function Events() {
  const { liveEvents, upcomingEvents, completedEvents, loading, error, refetch } = useEvents();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);

  const filterEvents = (events: SMPEvent[]) =>
    events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.participants.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase())) ||
        event.winners.some((w) => w.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType = !typeFilter || event.type === typeFilter;
      return matchesSearch && matchesType;
    });

  const filteredLive = filterEvents(liveEvents);
  const filteredUpcoming = filterEvents(upcomingEvents);
  const filteredCompleted = filterEvents(completedEvents);
  const eventTypes = ["PvP", "Lore", "Challenge", "Tournament"];

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${backgroundImages[2]})` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background/95 to-background pointer-events-none" />
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 py-6 relative z-10">
        <Header />

        <div className="mt-8 mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
            <Calendar className="w-8 h-8 text-primary" />
            EVENTS
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
            Track all Unstable SMP events in real-time via YouTube and Fandom Wiki.
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={refetch}
            disabled={loading}
            className="gap-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            Refresh
          </Button>
          {error && (
            <p className="text-destructive text-sm mt-2">{error}</p>
          )}
        </div>

        {/* Search & Filter */}
        <div className="glass-card p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search events by title, participant, or winner..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {eventTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(typeFilter === type ? null : type)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    typeFilter === type
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="glass-card p-6 text-center">
            <Zap className="w-8 h-8 mx-auto mb-2 text-destructive" />
            <p className="text-2xl font-bold text-foreground">{liveEvents.length}</p>
            <p className="text-sm text-muted-foreground">Live Now</p>
          </div>
          <div className="glass-card p-6 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold text-foreground">{upcomingEvents.length}</p>
            <p className="text-sm text-muted-foreground">Upcoming</p>
          </div>
          <div className="glass-card p-6 text-center">
            <Trophy className="w-8 h-8 mx-auto mb-2 text-accent" />
            <p className="text-2xl font-bold text-foreground">{completedEvents.length}</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </div>
        </div>

        {/* Loading State */}
        {loading && liveEvents.length === 0 && upcomingEvents.length === 0 && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Loading events...</span>
          </div>
        )}

        {/* Live Events */}
        {filteredLive.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
              <span className="w-3 h-3 bg-destructive rounded-full animate-pulse" />
              HAPPENING NOW
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredLive.map((event) => (
                <EventCard key={event.id} event={event} variant="live" />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Events */}
        {filteredUpcoming.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary" />
              UPCOMING EVENTS
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredUpcoming.map((event) => (
                <EventCard key={event.id} event={event} variant="upcoming" />
              ))}
            </div>
          </section>
        )}

        {/* Completed Events */}
        {filteredCompleted.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Trophy className="w-5 h-5 text-accent" />
              PAST EVENTS
            </h2>
            <div className="space-y-4">
              {filteredCompleted.map((event) => (
                <EventCard key={event.id} event={event} variant="completed" />
              ))}
            </div>
          </section>
        )}

        {/* No results */}
        {!loading && searchQuery && filteredLive.length === 0 && filteredUpcoming.length === 0 && filteredCompleted.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">No events found matching "{searchQuery}"</p>
          </div>
        )}

        {/* Wiki Attribution */}
        <div className="text-center text-xs text-muted-foreground mt-8 pb-8">
          <p>
            Event data sourced from{" "}
            <a 
              href="https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Unstable Universe Wiki
            </a>
            {" "}and YouTube creator channels.
          </p>
        </div>
      </div>
    </div>
  );
}
