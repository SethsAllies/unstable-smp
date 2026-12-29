import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import { Blocks, LogOut, LogIn, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { NotificationBell } from "./NotificationBell";
import { ThemeToggle } from "./ThemeToggle";
import { GlobalSearch } from "./GlobalSearch";
import { Notification } from "@/hooks/useNotifications";
import { useAuth } from "@/hooks/useAuth";
import { useSiteContent } from "@/hooks/useSiteContent";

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
  showHero?: boolean;
  showStatusBar?: boolean;
}

export function Header({
  notifications = [],
  unreadCount = 0,
  onMarkAsRead = () => {},
  onMarkAllAsRead = () => {},
  onClearNotifications = () => {},
  showHero = true,
  showStatusBar = true,
}: HeaderProps) {
  const { user, signOut } = useAuth();
  const { content } = useSiteContent();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    if (href.startsWith("/#")) return false;
    return location.pathname.startsWith(href);
  };

  const navigation = (mobile = false) => navItems.map((item) => {
    const classes = `rounded-xl px-4 py-2.5 text-xs tracking-wider transition-all ${
      isActive(item.href)
        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/15"
        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
    } ${mobile ? "block" : ""}`;

    if (item.href.startsWith("/#")) {
      return (
        <a key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)} className={classes}>
          {item.label}
        </a>
      );
    }

    return (
      <Link key={item.label} to={item.href} onClick={() => setMobileMenuOpen(false)} className={classes}>
        {item.label}
      </Link>
    );
  });

  return (
    <header className="relative z-50 mb-6">
      {showHero && (
        <div className="relative mb-6 overflow-hidden rounded-3xl">
          <div className="absolute inset-0">
            <img src={heroBg} alt="Unstable SMP hero background" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-background/70" />
          </div>
          <div className="relative px-6 py-12 md:px-12 md:py-20">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 backdrop-blur-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                <span className="text-sm font-semibold text-primary">{content.seasonSubtitle}</span>
              </div>
              <h1 className="mb-4 text-3xl leading-tight text-foreground md:text-5xl">
                <span className="font-mojangles text-primary">UNSTABLE</span><br />SMP
              </h1>
              <p className="mb-8 text-xl text-muted-foreground md:text-2xl">{content.headerDescription}</p>
              <div className="flex flex-wrap gap-4">
                <a href="https://discord.gg/unstableevents" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:glow-primary">
                  JOIN DISCORD
                </a>
                <Link to="/players" className="glass-card rounded-xl px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-card/90">
                  VIEW STATS
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <nav aria-label="Main navigation" className="glass-card relative px-3 py-3 shadow-xl shadow-background/20">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" aria-label="Unstable SMP home" className="group flex shrink-0 items-center gap-2.5 rounded-xl px-1.5 py-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:-rotate-6 group-hover:scale-105">
              <Blocks className="h-5 w-5" />
            </span>
            <span className="hidden font-mojangles text-sm leading-none text-foreground min-[420px]:block">
              UNSTABLE <span className="text-primary">SMP</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">{navigation()}</div>

          <div className="flex shrink-0 items-center gap-1.5">
            <GlobalSearch />
            <div className="hidden sm:block"><ThemeToggle /></div>
            <NotificationBell
              notifications={notifications}
              unreadCount={unreadCount}
              onMarkAsRead={onMarkAsRead}
              onMarkAllAsRead={onMarkAllAsRead}
              onClear={onClearNotifications}
            />
            {user ? (
              <button onClick={signOut} className="hidden items-center gap-1.5 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:flex" title="Sign out">
                <LogOut className="h-4 w-4" />
                <span className="hidden xl:inline">Sign Out</span>
              </button>
            ) : (
              <Link to="/login" aria-label="Sign in" className="hidden items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs text-primary transition-colors hover:bg-primary/20 sm:flex">
                <LogIn className="h-4 w-4" />
                <span className="hidden xl:inline">Sign In</span>
              </Link>
            )}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl p-2 text-foreground transition-colors hover:bg-muted lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mt-3 grid gap-1 border-t border-border/60 pt-3 lg:hidden">
            {navigation(true)}
            <div className="mt-2 flex items-center justify-between border-t border-border/60 px-3 pt-3">
              <span className="text-xs text-muted-foreground">Appearance</span>
              <ThemeToggle />
            </div>
            <div className="sm:hidden">
              {user ? (
                <button onClick={signOut} className="mt-2 flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-xs text-muted-foreground hover:bg-muted">
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              ) : (
                <Link to="/login" className="mt-2 flex items-center gap-2 rounded-xl px-4 py-3 text-xs text-primary hover:bg-primary/10">
                  <LogIn className="h-4 w-4" /> Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {showStatusBar && (
        <div className="glass-card mt-3 flex flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 animate-pulse-glow rounded-full bg-primary" />
            <span className="text-sm font-semibold text-primary">LIVE</span>
          </div>
          <span className="text-sm text-muted-foreground">Updated: {new Date().toLocaleTimeString()}</span>
          <span className="text-sm text-muted-foreground">Players: <strong className="text-accent">10</strong></span>
        </div>
      )}
    </header>
  );
}
