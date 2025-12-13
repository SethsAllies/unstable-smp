import { BookOpen, Users, Calendar, Swords, ExternalLink } from "lucide-react";

const wikiLinks = [
  {
    title: "Characters & Members",
    description: "Complete list of SMP members, their roles, and character lore",
    icon: Users,
    url: "https://unstable-universe-mc.fandom.com/wiki/Category:Characters",
    color: "primary",
  },
  {
    title: "Episodes & Seasons",
    description: "Full episode guide with summaries and key events",
    icon: Calendar,
    url: "https://unstable-universe-mc.fandom.com/wiki/Category:Episodes",
    color: "secondary",
  },
  {
    title: "Events & Battles",
    description: "Major PvP battles, tournaments, and special events",
    icon: Swords,
    url: "https://unstable-universe-mc.fandom.com/wiki/Category:Events",
    color: "accent",
  },
  {
    title: "Lore & Story",
    description: "Deep dive into the Unstable Universe storyline and arcs",
    icon: BookOpen,
    url: "https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe_Wiki",
    color: "neon-blue",
  },
];

const colorClasses = {
  primary: "bg-primary/20 text-primary group-hover:bg-primary/30",
  secondary: "bg-secondary/20 text-secondary group-hover:bg-secondary/30",
  accent: "bg-accent/20 text-accent group-hover:bg-accent/30",
  "neon-blue": "bg-neon-blue/20 text-neon-blue group-hover:bg-neon-blue/30",
};

export function WikiSection() {
  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-pixel text-sm md:text-base text-foreground flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-primary" />
            UNSTABLE WIKI
          </h2>
          <p className="font-retro text-xl text-muted-foreground mt-2">
            Explore the complete Unstable Universe lore and history
          </p>
        </div>
        <a
          href="https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe_Wiki"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-4 py-2 glass-card hover:bg-card/90 transition-colors font-retro text-primary"
        >
          Visit Full Wiki
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {wikiLinks.map((link) => (
          <a
            key={link.title}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card-hover p-6 group"
          >
            <div
              className={`w-12 h-12 rounded-xl ${colorClasses[link.color as keyof typeof colorClasses]} flex items-center justify-center mb-4 transition-colors`}
            >
              <link.icon className="w-6 h-6" />
            </div>
            <h3 className="font-pixel text-xs text-foreground mb-2 group-hover:text-primary transition-colors">
              {link.title}
            </h3>
            <p className="font-retro text-muted-foreground">{link.description}</p>
          </a>
        ))}
      </div>

      {/* Secondary Wiki Link */}
      <div className="mt-6 p-4 glass-card flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <p className="font-retro text-foreground">UnstableUniverseSMP Wiki</p>
            <p className="font-retro text-sm text-muted-foreground">Alternative community wiki</p>
          </div>
        </div>
        <a
          href="https://unstableuniversesmp.fandom.com/wiki/UnstableUniverseSMP_Wiki"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-secondary/20 hover:bg-secondary/30 rounded-lg transition-colors font-retro text-secondary flex items-center gap-2"
        >
          Explore
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
