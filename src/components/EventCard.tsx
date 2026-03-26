import { Trophy } from "lucide-react";
import { Event } from "@/data/mockData";

interface EventCardProps {
  event: Event;
}

const typeColors = {
  PvP: "bg-destructive/20 text-destructive",
  Lore: "bg-secondary/20 text-secondary",
  Challenge: "bg-accent/20 text-accent",
  Tournament: "bg-tier-diamond/20 text-tier-diamond",
};

const statusColors = {
  Upcoming: "bg-neon-blue/20 text-neon-blue",
  Live: "bg-primary/20 text-primary animate-pulse",
  Completed: "bg-muted text-muted-foreground",
};

export function EventCard({ event }: EventCardProps) {
  return (
    <div className="glass-card-hover p-4 mb-3">
      <div className="flex justify-between items-start mb-3">
        <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${statusColors[event.status]}`}>
          {event.status.toUpperCase()}
        </span>
        <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${typeColors[event.type]}`}>
          {event.type.toUpperCase()}
        </span>
      </div>
      <h3 className="text-sm font-bold text-foreground leading-relaxed mb-2">{event.name}</h3>
      <p className="text-sm text-muted-foreground mb-3">
        📅 {new Date(event.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
      </p>
      <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {event.participants.slice(0, 3).map((p) => (
          <span key={p} className="bg-muted/50 px-2 py-1 rounded text-sm text-foreground">{p}</span>
        ))}
        {event.participants.length > 3 && (
          <span className="bg-muted/50 px-2 py-1 rounded text-sm text-muted-foreground">+{event.participants.length - 3}</span>
        )}
      </div>
      {event.winners.length > 0 && (
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-accent" />
          {event.winners.map((w) => (
            <span key={w} className="bg-accent/20 text-accent px-2 py-1 rounded text-sm">{w}</span>
          ))}
        </div>
      )}
    </div>
  );
}