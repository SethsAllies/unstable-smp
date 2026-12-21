import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, BookOpen, ChevronLeft, ChevronRight, Play, Sparkles } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const accentClasses = {
  primary: "text-primary bg-primary/15 border-primary/30",
  secondary: "text-secondary bg-secondary/15 border-secondary/30",
  accent: "text-accent bg-accent/15 border-accent/30",
  destructive: "text-destructive bg-destructive/15 border-destructive/30",
};

export function HeroBanner() {
  const { slides, content } = useSiteContent();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeIndex = Math.min(current, Math.max(slides.length - 1, 0));
  const slide = slides[activeIndex];

  useEffect(() => {
    if (slides.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goTo = (index: number) => {
    if (slides.length > 0) setCurrent((index + slides.length) % slides.length);
  };

  if (!slide) return null;

  return (
    <section aria-labelledby="home-hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute -left-8 top-20 hidden h-16 w-16 rotate-12 rounded-2xl border border-primary/30 bg-primary/10 animate-levitate lg:block" />
      <div aria-hidden="true" className="absolute bottom-8 left-[46%] hidden h-5 w-5 rotate-45 bg-accent/70 animate-levitate-delayed lg:block" />

      <div className="grid items-center gap-10 py-8 md:py-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 lg:py-16">
        <div className="relative z-10">
          <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs tracking-[0.16em] text-primary" style={{ animationDelay: "60ms" }}>
            <Sparkles className="h-3.5 w-3.5" />
            {content.seasonSubtitle}
          </div>

          <h1 id="home-hero-title" aria-label="UNSTABLE SMP" className="hero-enter mt-7 font-mojangles text-[clamp(3.4rem,8vw,7.5rem)] leading-[0.82] tracking-[-0.035em]" style={{ animationDelay: "140ms" }}>
            <span className="block text-foreground">UNSTABLE</span>
            <span className="mt-3 block text-primary">SMP</span>
          </h1>

          <p className="hero-enter mt-7 font-mojangles text-lg text-foreground md:text-xl" style={{ animationDelay: "220ms" }}>
            {content.currentSeason} <span className="mx-2 text-muted-foreground">/</span> {content.seasonStatus}
          </p>
          <p className="hero-enter mt-4 max-w-xl text-base leading-7 text-muted-foreground md:text-lg" style={{ animationDelay: "280ms" }}>
            {content.headerDescription}
          </p>

          <div className="hero-enter mt-8 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
            <Link to="/players" className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20">
              EXPLORE PLAYERS
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#latest-videos" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-6 py-3.5 text-sm text-foreground backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-card">
              <Play className="h-4 w-4 text-destructive" />
              WATCH LATEST
            </a>
          </div>

          <a href="#latest-chapter" className="hero-enter mt-10 inline-flex items-center gap-2 text-xs tracking-wider text-muted-foreground transition-colors hover:text-primary" style={{ animationDelay: "440ms" }}>
            <ArrowDownRight className="h-4 w-4" />
            SCROLL INTO THE UNIVERSE
          </a>
        </div>

        <div className="hero-enter relative" style={{ animationDelay: "240ms" }}>
          <div aria-hidden="true" className="absolute -inset-3 -rotate-1 rounded-[2rem] border border-primary/20 bg-primary/5" />
          <div
            className="group relative min-h-[430px] overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-2xl shadow-background/60 md:min-h-[520px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <img
              key={slide.id}
              src={slide.image_url}
              alt=""
              className="hero-image-enter absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-background/60" />

            <div className="relative flex min-h-[430px] flex-col justify-between p-6 md:min-h-[520px] md:p-9">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-border/60 bg-background/70 px-3 py-1.5 text-[10px] tracking-[0.18em] text-muted-foreground backdrop-blur-md">
                  FEATURED STORY
                </span>
                <span className="font-mojangles text-sm text-foreground/80">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                </span>
              </div>

              <div key={`${slide.id}-copy`} className="hero-copy-enter mt-16">
                <span className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${accentClasses[slide.accent]}`}>
                  {slide.subtitle}
                </span>
                <h2 className="mt-5 max-w-xl font-mojangles text-3xl leading-tight text-foreground md:text-5xl">
                  {slide.title}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-foreground/75 md:text-base">
                  {slide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
                  {slide.source_url ? (
                    <a href={slide.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-primary hover:underline">
                      <BookOpen className="h-4 w-4" />
                      View wiki source
                    </a>
                  ) : <span />}

                  {slides.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button type="button" aria-label="Previous featured story" onClick={() => goTo(activeIndex - 1)} className="rounded-full border border-border/60 bg-background/70 p-2.5 text-foreground backdrop-blur-md transition-all hover:border-primary/50 hover:bg-primary hover:text-primary-foreground">
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button type="button" aria-label="Next featured story" onClick={() => goTo(activeIndex + 1)} className="rounded-full border border-border/60 bg-background/70 p-2.5 text-foreground backdrop-blur-md transition-all hover:border-primary/50 hover:bg-primary hover:text-primary-foreground">
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {slides.length > 1 && (
            <div className="relative mt-6 flex justify-center gap-2" aria-label="Choose featured story">
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show featured story ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${index === activeIndex ? "w-10 bg-primary" : "w-4 bg-muted-foreground/30 hover:bg-muted-foreground/60"}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
