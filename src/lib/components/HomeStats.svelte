<script lang="ts">
  import { ArrowRight, BookOpen, CalendarDays, Gamepad2, Trophy, Users, Zap } from 'lucide-svelte';
  import { href } from '#lib/nav.js';

  let {
    roster,
    trackedEvents,
    liveEvents,
    upcomingEvents
  }: { roster: number; trackedEvents: number; liveEvents: number; upcomingEvents: number } = $props();

  const stats = $derived([
    { label: 'ROSTER PROFILES', value: roster, icon: Users, className: 'text-primary', box: 'bg-primary/15' },
    { label: 'TRACKED EVENTS', value: trackedEvents, icon: CalendarDays, className: 'text-accent', box: 'bg-accent/15' },
    { label: 'LIVE CHAPTERS', value: liveEvents, icon: Zap, className: 'text-destructive', box: 'bg-destructive/15' },
    { label: 'UPCOMING EVENTS', value: upcomingEvents, icon: Trophy, className: 'text-tier-diamond', box: 'bg-tier-diamond/15' }
  ]);

  const discoveryLinks = [
    {
      href: href('players'),
      icon: Gamepad2,
      title: 'PLAYER PROFILES',
      copy: 'Meet the roster, their roles, teams and wiki-sourced stories straight from the database.',
      color: 'text-primary',
      bg: 'bg-primary/15'
    },
    {
      href: href('events'),
      title: 'EVENT ARCHIVE',
      icon: CalendarDays,
      copy: 'Revisit tournaments, wars, challenges, and turning points.',
      color: 'text-accent',
      bg: 'bg-accent/15'
    },
    {
      href: '#wiki',
      icon: BookOpen,
      title: 'UNSTABLE WIKI',
      copy: 'Follow the characters and lore behind every alliance.',
      color: 'text-tier-diamond',
      bg: 'bg-tier-diamond/15'
    }
  ];
</script>

<div class="space-y-4">
  <section aria-label="Unstable SMP at a glance" class="card-surface p-3 md:p-4">
    <div class="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {#each stats as stat, index (stat.label)}
        <div
          class="group flex items-center gap-3 rounded-2xl border border-transparent p-4 transition-all hover:border-border/70 hover:bg-surface-2/50"
          style:transition-delay={`${index * 30}ms`}
        >
          <div class="flex h-10 w-10 items-center justify-center rounded-xl {stat.box} transition-transform group-hover:-rotate-6 group-hover:scale-110">
            <stat.icon class="h-5 w-5 {stat.className}" />
          </div>
          <div>
            <p class="font-mojangles text-3xl leading-none text-foreground">{stat.value}</p>
            <p class="mt-1.5 text-[10px] tracking-wider text-muted">{stat.label}</p>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <nav aria-label="Explore Unstable SMP" class="grid gap-4 md:grid-cols-3">
    {#each discoveryLinks as item (item.title)}
      <a href={item.href} class="card-surface card-interactive card-hover group p-6 md:p-7">
        <div class="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl {item.bg} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
          <item.icon class="h-6 w-6 {item.color}" />
        </div>
        <h3 class="font-mojangles text-lg text-foreground">{item.title}</h3>
        <p class="mt-2 text-sm leading-6 text-muted">{item.copy}</p>
        <span class="mt-5 inline-flex items-center gap-2 text-xs {item.color}">
          EXPLORE <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </a>
    {/each}
  </nav>
</div>
