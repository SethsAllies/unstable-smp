import { useState } from "react";

const navItems = [
  { label: "PLAYERS", href: "#players" },
  { label: "EVENTS", href: "#events" },
  { label: "TEAMS", href: "#teams" },
];

export function Header() {
  const [activeTab, setActiveTab] = useState("PLAYERS");

  return (
    <header className="bg-card pixel-border-primary mb-8">
      {/* Title Bar */}
      <div className="bg-primary p-4">
        <h1 className="font-pixel text-xl text-primary-foreground text-center retro-glow">
          UNSTABLE SMP
        </h1>
        <p className="font-retro text-2xl text-primary-foreground/80 text-center mt-2">
          ⚔️ LIVE STATS DASHBOARD ⚔️
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex justify-center gap-2 p-3 bg-muted">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setActiveTab(item.label)}
            className={`px-6 py-2 font-pixel text-xs transition-all ${
              activeTab === item.label
                ? "bg-primary text-primary-foreground pixel-shadow"
                : "bg-card text-muted-foreground hover:text-foreground hover:bg-card/80"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Status Bar */}
      <div className="flex justify-between items-center px-4 py-2 bg-background border-t-4 border-border">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-primary animate-pulse" />
          <span className="font-retro text-lg text-primary">LIVE</span>
        </div>
        <span className="font-retro text-lg text-muted-foreground">
          Last Updated: {new Date().toLocaleTimeString()}
        </span>
        <div className="flex items-center gap-2">
          <span className="font-retro text-lg text-muted-foreground">
            Players Online:
          </span>
          <span className="font-pixel text-xs text-accent">3/6</span>
        </div>
      </div>
    </header>
  );
}
