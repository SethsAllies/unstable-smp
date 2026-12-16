import { useState, useEffect } from "react";
import { Clock, Calendar, Zap } from "lucide-react";
import { useEvents, type SMPEvent } from "@/hooks/useEvents";

function getTimeRemaining(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-xl md:text-2xl font-black text-foreground tabular-nums leading-none">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">{label}</span>
    </div>
  );
}

function EventCountdownCard({ event }: { event: SMPEvent }) {
  const [remaining, setRemaining] = useState(getTimeRemaining(event.date));

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining(getTimeRemaining(event.date));
    }, 1000);
    return () => clearInterval(timer);
  }, [event.date]);

  if (!remaining) return null;

  const typeColors: Record<string, string> = {
    PvP: "text-destructive",
    Lore: "text-secondary",
    Challenge: "text-accent",
    Tournament: "text-primary",
  };

  return (
    <div className="glass-card-hover p-5">
      <div className="flex items-center justify-between mb-3">
        <span className={`text-[10px] font-bold uppercase tracking-wider ${typeColors[event.type] || "text-primary"}`}>
          {event.type}
        </span>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span className="text-[10px]">{new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
        </div>
      </div>

      <h3 className="font-bold text-foreground text-sm mb-1">{event.name}</h3>
      <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{event.description}</p>

      <div className="flex items-center justify-center gap-4 p-3 rounded-xl bg-muted/30 border border-border/30">
        <CountdownUnit value={remaining.days} label="Days" />
        <span className="text-muted-foreground/40 text-lg font-bold">:</span>
        <CountdownUnit value={remaining.hours} label="Hrs" />
        <span className="text-muted-foreground/40 text-lg font-bold">:</span>
        <CountdownUnit value={remaining.minutes} label="Min" />
        <span className="text-muted-foreground/40 text-lg font-bold">:</span>
        <CountdownUnit value={remaining.seconds} label="Sec" />
      </div>
    </div>
  );
}

export function EventCountdowns() {
  const { events } = useEvents({ includeYouTube: false });
  const upcomingEvents = events
    .filter((e) => e.status === "Upcoming" && getTimeRemaining(e.date))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  if (upcomingEvents.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-6 h-6 text-accent" />
        <h2 className="text-xl font-bold text-foreground">EVENT COUNTDOWNS</h2>
        <Zap className="w-4 h-4 text-accent animate-pulse" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {upcomingEvents.map((event) => (
          <EventCountdownCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
