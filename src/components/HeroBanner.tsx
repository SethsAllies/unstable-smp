import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { players, events } from "@/data/mockData";

interface Slide {
  title: string;
  subtitle: string;
  description: string;
  bgImage: string;
  accentColor: string;
}

const slides: Slide[] = [
  {
    title: "UNSTABLE SMP",
    subtitle: "SEASON 2 BEGINS",
    description: "The Forgotten Dimension awaits. New alliances, new enemies, new lore.",
    bgImage: "https://img.youtube.com/vi/ji_ljyIrGxg/maxresdefault.jpg",
    accentColor: "primary",
  },
  {
    title: "THE KING'S TOURNAMENT",
    subtitle: "WHO WILL RULE?",
    description: `${events.find(e => e.name.includes("King"))?.participants.slice(0, 4).join(", ")} compete for the Crown of Unstable.`,
    bgImage: "https://img.youtube.com/vi/Oa0tqKHb4VA/maxresdefault.jpg",
    accentColor: "accent",
  },
  {
    title: players[0]?.displayName.toUpperCase() || "TOP PLAYER",
    subtitle: "#1 RANKED PLAYER",
    description: players[0]?.bio || "The best PvP player in the SMP.",
    bgImage: "https://img.youtube.com/vi/AUcJWUH4d1E/maxresdefault.jpg",
    accentColor: "secondary",
  },
  {
    title: "REVENGE OF THE EXILED",
    subtitle: "FLAME RETURNS",
    description: "FlameFrags was exiled. Now he's coming back with a vengeance.",
    bgImage: "https://img.youtube.com/vi/zCqJWe1dczo/maxresdefault.jpg",
    accentColor: "destructive",
  },
];

export function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current]);

  const goTo = (index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setIsTransitioning(false);
    }, 300);
  };

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative overflow-hidden rounded-2xl mb-12 group">
      {/* Background */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${isTransitioning ? "opacity-0" : "opacity-100"}`}
        style={{ backgroundImage: `url(${slide.bgImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      {/* Content */}
      <div className={`relative z-10 p-8 md:p-12 lg:p-16 min-h-[280px] md:min-h-[340px] flex flex-col justify-center transition-all duration-300 ${isTransitioning ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}>
        <span className={`inline-block text-xs font-bold tracking-widest text-${slide.accentColor} mb-2 uppercase`}>
          {slide.subtitle}
        </span>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground mb-3 tracking-tight leading-tight">
          {slide.title}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed">
          {slide.description}
        </p>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/60 backdrop-blur-sm border border-border/50 text-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background/80"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/60 backdrop-blur-sm border border-border/50 text-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background/80"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all ${i === current ? "w-8 bg-primary" : "w-3 bg-muted-foreground/40 hover:bg-muted-foreground/60"}`}
          />
        ))}
      </div>
    </section>
  );
}
