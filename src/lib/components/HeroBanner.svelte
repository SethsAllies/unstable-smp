<script lang="ts">
  import { fade } from 'svelte/transition';
  import { BookOpen, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-svelte';
  import { href } from '#lib/nav.js';
  import { formatDate } from '#lib/format.js';
  import type { HeroSlide, HomepageContent } from '#lib/siteContent.js';

  let { slides, content }: { slides: HeroSlide[]; content: HomepageContent } = $props();

  let active = $state(0);
  let paused = $state(false);

  const safeIndex = $derived(Math.min(active, Math.max(slides.length - 1, 0)));
  const slide = $derived(slides[safeIndex]);

  $effect(() => {
    if (slides.length < 2 || paused) return;
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const current = safeIndex;
    const timer = window.setInterval(() => {
      active = (current + 1) % slides.length;
    }, 7000);
    return () => window.clearInterval(timer);
  });

  function goTo(index: number) {
    if (slides.length > 0) active = (index + slides.length) % slides.length;
  }

  const accentText: Record<HeroSlide['accent'], string> = {
    primary: 'text-primary border-primary/40 bg-primary/10',
    secondary: 'text-accent border-accent/40 bg-accent/10',
    accent: 'text-tier-diamond border-tier-diamond/40 bg-tier-diamond/10',
    destructive: 'text-destructive border-destructive/40 bg-destructive/10'
  };

  const statusTone = $derived(
    content.seasonStatus === 'Live'
      ? 'bg-primary text-primary-foreground'
      : content.seasonStatus === 'Upcoming'
        ? 'bg-accent text-accent-foreground'
        : 'bg-surface-2 text-muted'
  );
</script>

{#if slide}
  <section aria-labelledby="featured-stories-title" class="space-y-6">
    <!-- Current season strip managed from the original site_content table -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <span class="eyebrow text-muted">CURRENT SEASON</span>
        <span class="font-mojangles text-lg text-foreground">{content.currentSeason}</span>
        <span
          class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider {statusTone}"
        >
          {#if content.seasonStatus === 'Live'}
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-current"></span>
          {/if}
          {content.seasonStatus}
        </span>
        <span class="hidden text-xs text-muted sm:inline">{formatDate(content.seasonDate)}</span>
      </div>
      <a href={href('events')} class="inline-flex items-center gap-1.5 text-xs text-primary link-underline">
        <CalendarDays class="h-3.5 w-3.5" /> Event archive
      </a>
    </div>

    <h2 id="featured-stories-title" class="sr-only">Featured stories</h2>

    <div
      class="card-surface grid overflow-hidden lg:grid-cols-[1.05fr_0.95fr]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Unstable SMP stories"
      onmouseenter={() => (paused = true)}
      onmouseleave={() => (paused = false)}
      onfocusin={() => (paused = true)}
      onfocusout={() => (paused = false)}
    >
      <div class="flex flex-col justify-between gap-6 p-6 md:p-8 lg:p-10">
        <div class="flex items-center justify-between gap-4">
          <span class="eyebrow rounded-full border border-border/70 px-3 py-1.5 text-[0.6rem] text-muted">
            FEATURED STORY
          </span>
          <span class="font-mojangles text-sm text-muted">
            {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {#key slide.id}
          <div in:fade={{ duration: 380 }} class="flex-1">
            <span
              class="inline-flex rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] {accentText[
                slide.accent
              ]}"
            >
              {slide.subtitle}
            </span>
            <h3 class="mt-4 max-w-xl font-mojangles text-3xl leading-tight text-foreground md:text-4xl xl:text-5xl">
              {slide.title}
            </h3>
            <p class="mt-4 max-w-lg text-sm leading-6 text-muted md:text-base">{slide.description}</p>
          </div>
        {/key}

        <div class="flex flex-wrap items-center justify-between gap-5">
          {#if slide.source_url}
            <a
              href={slide.source_url}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-xs text-primary link-underline"
            >
              <BookOpen class="h-4 w-4" /> View wiki source
            </a>
          {:else}
            <span></span>
          {/if}

          {#if slides.length > 1}
            <div class="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous featured story"
                onclick={() => goTo(safeIndex - 1)}
                class="rounded-full border border-border/70 bg-surface-2/60 p-2.5 text-foreground transition-all hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronLeft class="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next featured story"
                onclick={() => goTo(safeIndex + 1)}
                class="rounded-full border border-border/70 bg-surface-2/60 p-2.5 text-foreground transition-all hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronRight class="h-4 w-4" />
              </button>
            </div>
          {/if}
        </div>
      </div>

      <div class="relative min-h-[240px] overflow-hidden sm:min-h-[320px] lg:min-h-[420px]">
        {#key slide.id}
          <img
            in:fade={{ duration: 420 }}
            src={slide.image_url}
            alt={slide.title}
            class="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        {/key}
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent"></div>
        <div class="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <span class="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-[10px] tracking-wider text-muted backdrop-blur">
            {content.seasonSubtitle}
          </span>
          {#if slides.length > 1}
            <div class="flex gap-1.5" aria-label="Choose featured story">
              {#each slides as item, index (item.id)}
                <button
                  type="button"
                  aria-label={`Show featured story ${index + 1}`}
                  aria-current={index === safeIndex ? 'true' : undefined}
                  onclick={() => goTo(index)}
                  class="h-1.5 rounded-full transition-all duration-300 {index === safeIndex
                    ? 'w-8 bg-primary'
                    : 'w-3 bg-foreground/30 hover:bg-foreground/60'}"
                ></button>
              {/each}
            </div>
          {/if}
        </div>
      </div>
    </div>
  </section>
{/if}
