<script lang="ts">
  import { BookOpen, ChevronDown, ChevronUp } from 'lucide-svelte';
  import { formatDate } from '#lib/format.js';
  import type { LoreEventRow } from '#lib/types.js';

  let {
    events,
    error = null
  }: { events: Pick<LoreEventRow, 'id' | 'title' | 'description' | 'event_date' | 'category' | 'image_url'>[]; error?: string | null } =
    $props();

  let expanded = $state<string | null>(null);
  let showAll = $state(false);

  const displayed = $derived(showAll ? events : events.slice(0, 5));
  const rows = $derived(displayed.map((event) => ({ ...event, open: expanded === event.id })));

  const categoryColors: Record<string, string> = {
    story: 'bg-primary/15 text-primary border-primary/30',
    battle: 'bg-destructive/15 text-destructive border-destructive/30',
    discovery: 'bg-accent/15 text-accent border-accent/30',
    alliance: 'bg-tier-diamond/15 text-tier-diamond border-tier-diamond/30'
  };

  const dotColors: Record<string, string> = {
    story: 'bg-primary',
    battle: 'bg-destructive',
    discovery: 'bg-accent',
    alliance: 'bg-tier-diamond'
  };
</script>

<section aria-labelledby="lore-timeline-title">
  <div class="mb-6 flex items-center gap-3">
    <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15">
      <BookOpen class="h-4 w-4 text-accent" />
    </span>
    <h3 id="lore-timeline-title" class="font-mojangles text-xl text-foreground">LORE TIMELINE</h3>
  </div>

  {#if error}
    <p role="alert" class="card-surface border-destructive/30 p-4 text-sm text-destructive">
      Could not load the lore timeline: {error}
    </p>
  {:else if events.length === 0}
    <p class="card-surface p-6 text-sm text-muted">No verified lore entries yet.</p>
  {:else}
    <div class="relative">
      <div aria-hidden="true" class="absolute bottom-2 left-2 top-2 w-px bg-border"></div>

      <ol class="space-y-4">
        {#each rows as event (event.id)}
          <li class="relative pl-8">
            <span
              aria-hidden="true"
              class="absolute left-0 top-5 h-3.5 w-3.5 rounded-full border-2 border-background {dotColors[event.category] ?? 'bg-primary'}"
            ></span>
            <div class="card-surface card-interactive">
              <button
                type="button"
                onclick={() => (expanded = event.open ? null : event.id)}
                aria-expanded={event.open}
                class="flex w-full items-start justify-between gap-3 p-4 text-left md:p-5"
              >
                <span class="min-w-0 flex-1">
                  <span class="mb-1.5 flex flex-wrap items-center gap-2">
                    <span
                      class="rounded-full border px-2 py-0.5 text-[10px] uppercase {categoryColors[event.category] ??
                        'bg-surface-2 text-muted border-border'}"
                    >
                      {event.category}
                    </span>
                    <time class="text-xs text-muted" datetime={event.event_date}>
                      {formatDate(event.event_date)}
                    </time>
                  </span>
                  <span class="block text-sm font-bold text-foreground md:text-base">{event.title}</span>
                </span>
                {#if event.open}
                  <ChevronUp class="mt-1 h-4 w-4 shrink-0 text-muted" />
                {:else}
                  <ChevronDown class="mt-1 h-4 w-4 shrink-0 text-muted" />
                {/if}
              </button>

              {#if event.open}
                <div class="border-t border-border/70 px-4 pb-4 pt-3 md:px-5">
                  <p class="whitespace-pre-line text-sm leading-6 text-muted">{event.description}</p>
                  {#if event.image_url}
                    <img
                      src={event.image_url}
                      alt={event.title}
                      class="mt-3 max-h-48 rounded-lg object-cover"
                      loading="lazy"
                    />
                  {/if}
                </div>
              {/if}
            </div>
          </li>
        {/each}
      </ol>

      {#if events.length > 5}
        <button
          type="button"
          onclick={() => (showAll = !showAll)}
          class="ml-8 mt-4 text-sm text-primary link-underline"
        >
          {showAll ? 'Show less' : `Show all ${events.length} entries`}
        </button>
      {/if}
    </div>
  {/if}
</section>
