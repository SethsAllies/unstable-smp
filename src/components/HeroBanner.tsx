import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const accentClasses = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
  destructive: "text-destructive",
};

export function HeroBanner() {
  const { slides } = useSiteContent();
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const activeIndex = Math.min(current, slides.length - 1);

  const goTo = (index: number) => {
    if (index === activeIndex || slides.length < 2) return;
    setIsTransitioning(true);
    window.setTimeout(() => {
      setCurrent(index);
      setIsTransitioning(false);
    }, 250);
  };

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const slide = slides[activeIndex];
  if (!slide) return null;

  return (
    <section aria-label="Featured Unstable SMP stories" className="relative overflow-hidden rounded-2xl mb-12 group">
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${isTransitioning ? "opacity-0" : "opacity-100"}`}
        style={{ backgroundImage: `url(${slide.image_url})` }}
      />
      <div className="absolute inset-0 bg-background/70" />

      <div className={`relative z-10 p-8 md:p-12 lg:p-16 min-h-[280px] md:min-h-[340px] flex flex-col justify-center transition-all duration-300 ${isTransitioning ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}>
        <span className={`inline-block text-xs font-bold tracking-widest ${accentClasses[slide.accent]} mb-2 uppercase`}>
          {slide.subtitle}
        </span>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground mb-3 tracking-tight leading-tight">
          {slide.title}
        </h2>
        <p className="text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed">
          {slide.description}
        </p>
        {slide.source_url && (
          <a href={slide.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline mt-4 w-fit">
            View wiki source
          </a>
        )}
      </div>

      {slides.length > 1 && (
        <>
          <button
            aria-label="Previous banner"
            onClick={() => goTo((activeIndex - 1 + slides.length) % slides.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/60 backdrop-blur-sm border border-border/50 text-foreground opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-background/80"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            aria-label="Next banner"
            onClick={() => goTo((activeIndex + 1) % slides.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/60 backdrop-blur-sm border border-border/50 text-foreground opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-background/80"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {slides.map((item, index) => (
              <button
                key={item.id}
                aria-label={`Show banner ${index + 1}`}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-primary" : "w-3 bg-muted-foreground/40 hover:bg-muted-foreground/60"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
