import { ExternalLink, Youtube, Users, Gamepad2, Shield, Star, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: Youtube,
    title: "Watch the Content",
    description: "Start by watching Unstable SMP videos from official creators like SpokeIsHere, ParrotX2, Wemmbu, and FlameFrags to understand the lore and gameplay.",
    color: "text-destructive",
    bgColor: "bg-destructive/20",
  },
  {
    icon: Users,
    title: "Join the Discord",
    description: "Join the official Discord server to connect with the community, participate in discussions, and stay updated on events and announcements.",
    color: "text-[#5865F2]",
    bgColor: "bg-[#5865F2]/20",
  },
  {
    icon: Gamepad2,
    title: "Apply During Open Events",
    description: "The SMP occasionally opens applications for new members during special events. Watch for announcements on Discord and YouTube.",
    color: "text-primary",
    bgColor: "bg-primary/20",
  },
  {
    icon: Shield,
    title: "Prove Your Skills",
    description: "Demonstrate your Minecraft skills, creativity, or content creation abilities. Top MCTiers players and established creators have the best chances.",
    color: "text-accent",
    bgColor: "bg-accent/20",
  },
];

const requirements = [
  "Active Minecraft player with good PvP or building skills",
  "Content creator with consistent uploads (preferred)",
  "Positive community reputation",
  "Willingness to participate in lore and events",
  "Discord account for communication",
];

export function HowToJoin() {
  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground flex items-center gap-3">
            <Star className="w-6 h-6 text-accent" />
            HOW TO JOIN
          </h2>
          <p className="text-muted-foreground mt-2">
            Want to be part of Unstable SMP? Here's what you need to know.
          </p>
        </div>
        <a
          href="https://unstable-universe-mc.fandom.com/wiki/All_Members"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-4 py-2 glass-card hover:bg-card/90 transition-colors text-primary"
        >
          View All Members
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Steps */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {steps.map((step, index) => (
          <div key={step.title} className="glass-card-hover p-6 group">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-lg ${step.bgColor} flex items-center justify-center`}>
                <step.icon className={`w-5 h-5 ${step.color}`} />
              </div>
              <span className="text-xs font-bold text-muted-foreground">STEP {index + 1}</span>
            </div>
            <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              {step.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      {/* Requirements */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Requirements
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {requirements.map((req) => (
            <div key={req} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
              <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{req}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
          <p className="text-sm text-foreground">
            <strong>Note:</strong> Unstable SMP is an invite-only server. Most members are established content creators or highly skilled players who were personally invited. Keep creating content and engaging with the community for the best chances!
          </p>
        </div>
      </div>
    </section>
  );
}