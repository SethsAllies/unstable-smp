import { Sparkles, ArrowRight } from "lucide-react";

interface UpdateItem {
  date: string;
  title: string;
  description: string;
  tag: "feature" | "fix" | "update" | "content";
}

const UPDATES: UpdateItem[] = [
  {
    date: "2026-03-21",
    title: "Project Recontinued!",
    description: "The Unstable SMP Dashboard is back and actively maintained again.",
    tag: "update",
  },
  {
    date: "2026-03-21",
    title: "New Hero Background",
    description: "Fresh Minecraft-themed hero image for a more immersive experience.",
    tag: "feature",
  },
  {
    date: "2026-03-21",
    title: "Dark/Light Theme Toggle",
    description: "Switch between dark and light mode with persistent preference.",
    tag: "feature",
  },
  {
    date: "2026-03-21",
    title: "Real-Time YouTube Tracking",
    description: "Creator stats and videos now auto-refresh every 5 minutes via YouTube API.",
    tag: "update",
  },
  {
    date: "2026-03-21",
    title: "Event Timeline Overhaul",
    description: "Events now pull live data from YouTube and show real-time status updates.",
    tag: "content",
  },
];

const tagStyles: Record<UpdateItem["tag"], string> = {
  feature: "bg-primary/20 text-primary",
  fix: "bg-destructive/20 text-destructive",
  update: "bg-accent/20 text-accent",
  content: "bg-secondary/20 text-secondary",
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function WhatsNew() {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold text-foreground tracking-wide">WHAT'S NEW</h2>
      </div>

      <div className="space-y-3">
        {UPDATES.map((item, i) => (
          <div
            key={i}
            className="glass-card-hover p-4 flex items-start gap-4 group"
          >
            <div className="text-xs text-muted-foreground font-mono whitespace-nowrap pt-0.5 min-w-[3rem]">
              {formatDate(item.date)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${tagStyles[item.tag]}`}>
                  {item.tag}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors shrink-0 mt-1" />
          </div>
        ))}
      </div>
    </section>
  );
}
