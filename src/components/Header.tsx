import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import { Menu, X, LogOut, LogIn } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { NotificationBell } from "./NotificationBell";
import { ThemeToggle } from "./ThemeToggle";
import { GlobalSearch } from "./GlobalSearch";
import { Notification } from "@/hooks/useNotifications";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "PLAYERS", href: "/players" },
  { label: "CREATORS", href: "/creators" },
  { label: "EVENTS", href: "/events" },
  { label: "WIKI", href: "/#wiki" },
];

interface HeaderProps {
  notifications?: Notification[];
  unreadCount?: number;
  onMarkAsRead?: (id: string) => void;
  onMarkAllAsRead?: () => void;
  onClearNotifications?: () => void;
}

export function Header({
  notifications = [],
  unreadCount = 0,
  onMarkAsRead = () => {},
  onMarkAllAsRead = () => {},
  onClearNotifications = () => {}
}: HeaderProps) {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    if (href.startsWith("/#")) return false;
    return location.pathname.startsWith(href);
  };

  return (
    <header className="relative z-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl mb-8">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Unstable SMP hero background"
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
              <span className="text-sm font-semibold text-primary">SEASON 2 NOW LIVE</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-4">
              <span className="gradient-text font-mojangles">UNSTABLE</span>
              <br />
              <span className="text-foreground">SMP</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              The ultimate Minecraft content series. Track stats, watch events, and follow the chaos.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://discord.gg/unstableevents"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 gradient-primary rounded-xl text-sm font-semibold text-primary-foreground hover:glow-primary transition-all"
              >
                JOIN DISCORD
              </a>
              <a
                href="#players"
                className="px-6 py-3 glass-card hover:bg-card/90 rounded-xl text-sm font-semibold text-foreground transition-all"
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
          <span className="text-sm font-bold text-primary">MENU</span>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-foreground"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <div className="hidden md:flex justify-center gap-2">
          {navItems.map((item) => {
            const isExternal = item.href.startsWith("/#");
            if (isExternal) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all text-muted-foreground hover:text-foreground hover:bg-muted/50`}
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all ${
                  isActive(item.href)
                    ? "gradient-primary text-primary-foreground glow-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden flex flex-col gap-2 p-4">
            {navItems.map((item) => {
              const isExternal = item.href.startsWith("/#");
              if (isExternal) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 text-sm font-semibold rounded-xl transition-all text-muted-foreground hover:text-foreground hover:bg-muted/50`}
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
                    isActive(item.href)
                      ? "gradient-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>

      {/* Status Bar */}
      <div className="glass-card px-4 md:px-6 py-3 flex flex-wrap justify-between items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" />
          <span className="text-sm font-semibold text-primary">LIVE</span>
        </div>
        <span className="text-sm text-muted-foreground">
          Updated: {new Date().toLocaleTimeString()}
        </span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Players:</span>
            <span className="text-sm font-bold text-accent">10</span>
          </div>
          <GlobalSearch />
          <ThemeToggle />
          <NotificationBell
            notifications={notifications}
            unreadCount={unreadCount}
            onMarkAsRead={onMarkAsRead}
            onMarkAllAsRead={onMarkAllAsRead}
            onClear={onClearNotifications}
          />
          {user ? (
            <button
              onClick={signOut}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted rounded-lg transition-colors"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
