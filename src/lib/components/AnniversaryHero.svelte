<script lang="ts">
  import { ArrowRight, Gamepad2, Sparkles } from 'lucide-svelte';
  import AnimatedCounter from './AnimatedCounter.svelte';
  import PixelParticles from './PixelParticles.svelte';
  import { assetUrl, href } from '#lib/nav.js';
  import { formatDate } from '#lib/format.js';
  import type { AnniversaryData } from '#lib/anniversary.js';

  let { anniversary }: { anniversary: AnniversaryData } = $props();

  const emblem = assetUrl('images/anniversary-emblem.png');
  const counters = $derived([
    { label: 'DAYS SINCE LAUNCH', value: anniversary.daysSinceLaunch },
    { label: 'PLAYERS TRACKED', value: anniversary.counters.players },
    { label: 'WIKI ARTICLES', value: anniversary.counters.wiki },
    { label: 'SITE RELEASES', value: anniversary.counters.updates }
  ]);
</script>

<section aria-labelledby="anniversary-hero-title" class="relative overflow-hidden">
  <div aria-hidden="true" class="pixel-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"></div>
  <PixelParticles class="opacity-80" />

  <div class="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8">
    <div class="relative z-10">
      <div
        class="animate-float-in inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 opacity-0"
        style:animation-delay="40ms"
      >
        <Sparkles class="h-3.5 w-3.5 text-accent" />
        <span class="eyebrow text-[0.64rem] text-accent">One-Year Anniversary Edition</span>
      </div>

      <h1
        id="anniversary-hero-title"
        class="animate-float-in mt-6 font-mojangles text-[clamp(2.6rem,6.6vw,5.4rem)] leading-[0.9] tracking-tight opacity-0"
        style:animation-delay="120ms"
      >
        <span class="block text-foreground">ONE YEAR OF</span>
        <span class="mt-2 block text-primary text-glow-primary">UNSTABLE SMP</span>
      </h1>

      <p
        class="animate-float-in mt-5 font-mojangles text-sm tracking-wide text-accent opacity-0"
        style:animation-delay="200ms"
      >
        {formatDate(anniversary.launchDate).toUpperCase()}
        <span class="mx-2 text-muted">/</span>
        {formatDate(anniversary.anniversaryDate).toUpperCase()}
      </p>

      <p
        class="animate-float-in mt-4 max-w-xl text-base leading-7 text-muted opacity-0 md:text-lg"
        style:animation-delay="260ms"
      >
        {#if anniversary.hasDatabaseData}
          The dashboard has tracked {anniversary.counters.players} roster profile{anniversary.counters.players === 1 ? '' : 's'},
          {anniversary.counters.wiki} wiki article{anniversary.counters.wiki === 1 ? '' : 's'} and
          {anniversary.counters.updates + anniversary.counters.news} recorded site and news updates since the first
          database entries. Here is the verified first year.
        {:else}
          The community dashboard for the stories, creators, players and events of Unstable SMP — rebuilt for its
          first anniversary on SvelteKit.
        {/if}
      </p>

      <div class="animate-float-in mt-8 flex flex-wrap gap-3 opacity-0" style:animation-delay="330ms">
        <a
          href="#anniversary"
          class="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:brightness-110"
        >
          EXPLORE THE FIRST YEAR
          <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href={href('players')}
          class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-primary/50"
        >
          <Gamepad2 class="h-4 w-4 text-primary" />
          MEET THE ROSTER
        </a>
      </div>

      <div
        class="animate-float-in mt-10 grid grid-cols-2 gap-6 rounded-2xl border border-border/70 bg-surface/60 p-5 opacity-0 backdrop-blur md:grid-cols-4 md:p-6"
        style:animation-delay="400ms"
      >
        {#each counters as counter (counter.label)}
          <AnimatedCounter value={counter.value} label={counter.label} />
        {/each}
      </div>
    </div>

    <div class="animate-float-in relative mx-auto w-full max-w-[30rem] opacity-0" style:animation-delay="220ms">
      <div aria-hidden="true" class="absolute inset-6 rounded-full border border-dashed border-accent/30 animate-spin-slow"></div>
      <div aria-hidden="true" class="absolute inset-12 rounded-full border border-primary/20"></div>

      <div class="relative">
        <img
          src={emblem}
          alt="Unstable SMP one-year anniversary emblem: an emerald and gold blocky numeral one inside a Minecraft-style crest"
          width="1024"
          height="1024"
          class="relative mx-auto w-full [filter:drop-shadow(0_24px_48px_rgba(0,0,0,0.45))]"
          fetchpriority="high"
        />

        <div
          class="card-surface absolute left-0 top-4 rounded-xl border-accent/40 px-3 py-2 font-mojangles text-[0.65rem] tracking-widest text-accent sm:top-8"
        >
          YEAR 01
        </div>
        <div
          class="card-surface absolute bottom-3 right-0 flex items-center gap-2 rounded-xl border-primary/30 px-3 py-2 sm:bottom-8"
        >
          <span class="h-2 w-2 animate-pulse rounded-full bg-primary"></span>
          <span class="font-mojangles text-[0.62rem] tracking-widest text-foreground">EST. 2025</span>
        </div>
      </div>
    </div>
  </div>
</section>
