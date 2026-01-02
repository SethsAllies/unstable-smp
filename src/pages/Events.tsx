import { Header } from "@/components/Header";
import { EventCard } from "@/components/EventCard";
import { events, backgroundImages } from "@/data/mockData";
import { Calendar, Zap, Trophy, Clock, Users, Gift, ChevronRight } from "lucide-react";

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

export default function Events() {
  const liveEvents = events.filter((e) => e.status === "Live");
  const upcomingEvents = events.filter((e) => e.status === "Upcoming");
  const completedEvents = events.filter((e) => e.status === "Completed");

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

        {/* Page Header */}
        <div className="mt-8 mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
            <Calendar className="w-8 h-8 text-primary" />
            EVENTS
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track all Unstable SMP events - from epic PvP tournaments to lore-defining moments.
          </p>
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

        {/* Live Events */}
        {liveEvents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
              <span className="w-3 h-3 bg-destructive rounded-full animate-pulse" />
              HAPPENING NOW
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {liveEvents.map((event) => (
                <div key={event.id} className="glass-card-hover p-6 border-l-4 border-destructive">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-bold ${statusColors[event.status]}`}>
                        🔴 LIVE
                      </span>
                      <h3 className="text-lg font-bold text-foreground mt-2">{event.name}</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${typeColors[event.type]}`}>
                      {event.type}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">{event.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{event.participants.length} participants</span>
                    </div>
                    <div className="flex items-center gap-2 text-accent">
                      <Gift className="w-4 h-4" />
                      <span>{event.rewards}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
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
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary" />
              UPCOMING EVENTS
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="glass-card-hover p-6 border-l-4 border-primary">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-bold ${statusColors[event.status]}`}>
                          {getTimeUntil(event.date)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(event.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground">{event.name}</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${typeColors[event.type]}`}>
                      {event.type}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">{event.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{event.participants.length} participants</span>
                    </div>
                    <div className="flex items-center gap-2 text-accent">
                      <Gift className="w-4 h-4" />
                      <span>{event.rewards}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Completed Events */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Trophy className="w-5 h-5 text-accent" />
            PAST EVENTS
          </h2>
          <div className="space-y-4">
            {completedEvents.map((event) => (
              <div key={event.id} className="glass-card p-6 opacity-80 hover:opacity-100 transition-opacity">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${typeColors[event.type]}`}>
                        {event.type}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{event.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                  </div>
                  <div className="text-right ml-4">
                    {event.winners.length > 0 && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Winner</p>
                        <p className="text-lg font-bold text-primary">🏆 {event.winners[0]}</p>
                      </div>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground ml-4" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}