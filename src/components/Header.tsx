import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "PLAYERS", href: "#players" },
  { label: "CREATORS", href: "#creators" },
  { label: "EVENTS", href: "#events" },
  { label: "WIKI", href: "#wiki" },
];

export function Header() {
  const [activeTab, setActiveTab] = useState("HOME");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl mb-8">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80"
            alt="Gaming background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        </div>

        {/* Content */}
        <div className="relative py-12 md:py-20 px-6 md:px-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="font-retro text-primary">SEASON 3 NOW LIVE</span>
            </div>
            <h1 className="font-pixel text-2xl md:text-4xl text-foreground leading-relaxed mb-4">
              <span className="gradient-text">UNSTABLE</span>
              <br />
              <span className="text-foreground">SMP</span>
            </h1>
            <p className="font-retro text-2xl md:text-3xl text-muted-foreground mb-8">
              The ultimate Minecraft content series. Track stats, watch events, and follow the chaos.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://discord.gg/unstableevents"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 gradient-primary rounded-xl font-pixel text-xs text-primary-foreground hover:glow-primary transition-all"
              >
                JOIN DISCORD
              </a>
              <a
                href="#players"
                className="px-6 py-3 glass-card hover:bg-card/90 rounded-xl font-pixel text-xs text-foreground transition-all"
              >
                VIEW STATS
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="glass-card p-2 mb-8">
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center justify-between px-4 py-2">
          <span className="font-pixel text-xs text-primary">MENU</span>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-foreground"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-center gap-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setActiveTab(item.label)}
              className={`px-6 py-3 font-pixel text-xs rounded-xl transition-all ${
                activeTab === item.label
                  ? "gradient-primary text-primary-foreground glow-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden flex flex-col gap-2 p-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveTab(item.label);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-3 font-pixel text-xs rounded-xl transition-all ${
                  activeTab === item.label
                    ? "gradient-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Status Bar */}
      <div className="glass-card px-4 md:px-6 py-3 flex flex-wrap justify-between items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" />
          <span className="font-retro text-lg text-primary">LIVE</span>
        </div>
        <span className="font-retro text-lg text-muted-foreground">
          Updated: {new Date().toLocaleTimeString()}
        </span>
        <div className="flex items-center gap-2">
          <span className="font-retro text-lg text-muted-foreground">Online:</span>
          <span className="font-pixel text-xs text-accent">3/6</span>
        </div>
      </div>
    </header>
  );
}
