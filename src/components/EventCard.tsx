import { Event } from "@/data/mockData";

interface EventCardProps {
  event: Event;
}

const typeColors = {
  PvP: "bg-destructive",
  Lore: "bg-secondary",
  Challenge: "bg-accent text-background",
  Tournament: "bg-tier-diamond text-background",
};

const statusColors = {
  Upcoming: "bg-neon-blue text-background",
  Live: "bg-primary text-primary-foreground animate-pulse-glow",
  Completed: "bg-muted text-muted-foreground",
};

export function EventCard({ event }: EventCardProps) {
  return (
    <div className="bg-card pixel-border pixel-shadow p-4">
      {/* Status Badge */}
      <div className="flex justify-between items-start mb-3">
        <span className={`px-3 py-1 font-pixel text-xs ${statusColors[event.status]}`}>
          {event.status.toUpperCase()}
        </span>
        <span className={`px-3 py-1 font-pixel text-xs ${typeColors[event.type]}`}>
          {event.type.toUpperCase()}
        </span>
      </div>

      {/* Event Name */}
      <h3 className="font-pixel text-sm text-foreground leading-relaxed mb-2">
        {event.name}
      </h3>

      {/* Date */}
      <p className="font-retro text-xl text-muted-foreground mb-3">
        📅 {new Date(event.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </p>

      {/* Description */}
      <p className="font-retro text-lg text-muted-foreground mb-4">
        {event.description}
      </p>

      {/* Participants */}
      <div className="mb-3">
        <p className="font-retro text-sm text-muted-foreground mb-1">PARTICIPANTS:</p>
        <div className="flex flex-wrap gap-2">
          {event.participants.map((participant) => (
            <span
              key={participant}
              className="bg-muted px-2 py-1 font-retro text-lg text-foreground"
            >
              {participant}
            </span>
          ))}
        </div>
      </div>

      {/* Winners */}
      {event.winners.length > 0 && (
        <div className="mb-3">
          <p className="font-retro text-sm text-accent mb-1">🏆 WINNERS:</p>
          <div className="flex flex-wrap gap-2">
            {event.winners.map((winner) => (
              <span
                key={winner}
                className="bg-accent text-background px-2 py-1 font-retro text-lg"
              >
                {winner}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Rewards */}
      <div className="bg-muted/50 p-2 pixel-border">
        <p className="font-retro text-sm text-muted-foreground">REWARDS:</p>
        <p className="font-retro text-lg text-primary">{event.rewards}</p>
      </div>
    </div>
  );
}
