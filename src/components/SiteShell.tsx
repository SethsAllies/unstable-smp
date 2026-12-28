import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  return (
    <Reveal>
      <footer className="mt-24 border-t border-border/70 py-10 md:mt-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link to="/" className="font-mojangles text-2xl text-foreground">UNSTABLE <span className="text-primary">SMP</span></Link>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">A community dashboard for the stories, creators, players, and events of Unstable SMP.</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted-foreground">
            <Link to="/players" className="transition-colors hover:text-primary">Players</Link>
            <Link to="/creators" className="transition-colors hover:text-primary">Creators</Link>
            <Link to="/events" className="transition-colors hover:text-primary">Events</Link>
            <Link to="/wiki" className="transition-colors hover:text-primary">Wiki</Link>
            <a href="https://discord.gg/unstableevents" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">Discord</a>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-border/50 pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>UNSTABLE SMP DASHBOARD</span>
          <span className="inline-flex items-center gap-2"><Sparkles className="h-3 w-3 text-primary" /> Data sourced from YouTube, Fandom, and the community.</span>
        </div>
      </footer>
    </Reveal>
  );
}

interface SiteShellProps {
  children: ReactNode;
  headerProps?: ComponentProps<typeof Header>;
  afterHeader?: ReactNode;
  mainClassName?: string;
}

export function SiteShell({ children, headerProps, afterHeader, mainClassName }: SiteShellProps) {
  return (
    <div className="home-page relative min-h-screen overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-56 top-[45%] h-[30rem] w-[30rem] rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-0 right-[15%] h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-primary px-4 py-2 text-primary-foreground transition-transform focus:translate-y-0">
        Skip to content
      </a>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <Header showHero={false} showStatusBar={false} {...headerProps} />
        {afterHeader}
        <main id="main-content" className={cn("space-y-24 md:space-y-32", mainClassName)}>
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  actions?: ReactNode;
}

export function PageIntro({ eyebrow, title, description, actions }: PageIntroProps) {
  return (
    <section aria-labelledby="page-title" className="py-4 md:py-8">
      <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs tracking-[0.16em] text-primary" style={{ animationDelay: "60ms" }}>
        <Sparkles className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 id="page-title" className="hero-enter max-w-3xl text-balance font-mojangles text-4xl leading-[0.95] tracking-[-0.02em] text-foreground sm:text-5xl md:text-6xl" style={{ animationDelay: "140ms" }}>
            {title}
          </h1>
          <p className="hero-enter mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg" style={{ animationDelay: "220ms" }}>
            {description}
          </p>
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-3 md:justify-end">{actions}</div> : null}
      </div>
    </section>
  );
}

interface PageChapterProps {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function PageChapter({ id, number, eyebrow, title, description, children }: PageChapterProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <Reveal>
        <div className="grid gap-5 border-t border-border/70 pt-8 md:grid-cols-[0.75fr_1.25fr] md:items-end">
          <div>
            <p className="font-mojangles text-xs tracking-[0.18em] text-primary">{number} / {eyebrow}</p>
            <h2 id={`${id}-title`} className="mt-3 max-w-xl font-mojangles text-3xl leading-tight text-foreground md:text-4xl">{title}</h2>
          </div>
          {description ? (
            <p className="max-w-xl text-sm leading-6 text-muted-foreground md:justify-self-end md:text-base">{description}</p>
          ) : null}
        </div>
      </Reveal>
      <div className="mt-10 space-y-10">{children}</div>
    </section>
  );
}
