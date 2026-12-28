import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <SiteShell mainClassName="space-y-0">
      <section aria-labelledby="page-title" className="flex min-h-[60vh] flex-col items-center justify-center py-10 text-center md:py-16">
        <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs tracking-[0.16em] text-primary">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          ERROR 404
        </div>
        <h1 id="page-title" className="hero-enter mt-6 text-balance font-mojangles text-5xl leading-[0.9] tracking-[-0.02em] text-foreground sm:text-6xl md:text-8xl" style={{ animationDelay: "120ms" }}>
          PAGE <span className="text-primary">NOT FOUND</span>
        </h1>
        <p className="hero-enter mt-6 max-w-md text-base leading-7 text-muted-foreground" style={{ animationDelay: "200ms" }}>
          This page has drifted out of the timeline. Head back to the dashboard to pick up the story.
        </p>
        <div className="hero-enter mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "280ms" }}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs text-primary-foreground transition-all hover:glow-primary"
          >
            BACK TO HOME
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/players"
            className="glass-card-hover inline-flex items-center gap-2 px-5 py-3 text-xs text-foreground"
          >
            VIEW PLAYERS
          </Link>
        </div>
      </section>
    </SiteShell>
  );
};

export default NotFound;
