<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { Calendar, Clock, Loader2, RefreshCw, Search, Trophy, Zap } from 'lucide-svelte';
  import EventCard from '#lib/components/EventCard.svelte';
  import { buildEvents, groupEvents, type SMPEvent } from '#lib/events.js';
  import { youtube } from '#lib/youtubeState.svelte.js';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  let now = $state(Date.now());
  let searchQuery = $state('');
  let typeFilter = $state<string | null>(null);

  onMount(() => {
    const timer = setInterval(() => (now = Date.now()), 30_000);
    return () => clearInterval(timer);
  });

  // YouTube activity can promote an event to Live, exactly like the React page.
  const events = $derived(buildEvents(data.homepage, youtube.videos));
  const grouped = $derived(groupEvents(events));

  const eventTypes: SMPEvent['type'][] = ['PvP', 'Lore', 'Challenge', 'Tournament'];

  const filtered = (list: SMPEvent[]) =>
    list.filter((event) => {
      const term = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !term ||
        event.name.toLowerCase().includes(term) ||
        event.participants.some((participant) => participant.toLowerCase().includes(term)) ||
        event.winners.some((winner) => winner.toLowerCase().includes(term));
      const matchesType = !typeFilter || event.type === typeFilter;
      return matchesSearch && matchesType;
    });

  const liveEvents = $derived(filtered(grouped.liveEvents));
  const upcomingEvents = $derived(filtered(grouped.upcomingEvents));
  const completedEvents = $derived(filtered(grouped.completedEvents));
  const loading = $derived(youtube.videosLoading && youtube.videos.length === 0);
</script>

<svelte:head>
  <title>Events — Unstable SMP Anniversary Edition</title>
  <meta
    name="description"
    content="Track Unstable SMP events: live chapters, upcoming countdowns, tournaments, wars and the completed event archive."
  />
  <link rel="canonical" href={`${page.url.origin}${page.url.pathname}`} />
</svelte:head>

<div class="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
  <header class="text-center">
    <p class="eyebrow text-primary">THE ARCHIVE</p>
    <h1 class="mt-3 flex items-center justify-center gap-3 font-mojangles text-3xl text-foreground md:text-4xl">
      <Calendar class="h-7 w-7 text-primary" /> Events
    </h1>
    <p class="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted md:text-base">
      Track Unstable SMP events with live status updates backed by creator YouTube activity, editable season content
      and the original event archive.
    </p>
    <button
      type="button"
      onclick={() => youtube.refresh()}
      disabled={youtube.videosLoading}
      class="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 disabled:opacity-50"
    >
      {#if youtube.videosLoading}
        <Loader2 class="h-4 w-4 animate-spin" />
      {:else}
        <RefreshCw class="h-4 w-4" />
      {/if}
      Refresh
    </button>
    {#if youtube.videosError}
      <p role="alert" class="mx-auto mt-3 max-w-xl text-sm text-destructive">{youtube.videosError}</p>
    {/if}
  </header>

  <div class="card-surface mt-8 p-4">
    <div class="flex flex-col gap-4 md:flex-row md:items-center">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          placeholder="Search events by title, participant, or winner..."
          bind:value={searchQuery}
          class="field pl-10"
          aria-label="Search events"
        />
      </div>
      <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by event type">
        {#each eventTypes as type (type)}
          <button
            type="button"
            aria-pressed={typeFilter === type}
            onclick={() => (typeFilter = typeFilter === type ? null : type)}
            class="rounded-lg px-3 py-2 text-xs font-medium transition-all {typeFilter === type
              ? 'bg-primary text-primary-foreground'
              : 'bg-surface-2/60 text-muted hover:bg-surface-2 hover:text-foreground'}"
          >
            {type}
          </button>
        {/each}
      </div>
    </div>
  </div>

  <div class="mt-8 grid grid-cols-3 gap-4">
    <div class="card-surface p-5 text-center">
      <Zap class="mx-auto mb-2 h-6 w-6 text-destructive" />
      <p class="font-mojangles text-2xl text-foreground">{grouped.liveEvents.length}</p>
      <p class="text-xs text-muted">Live Now</p>
    </div>
    <div class="card-surface p-5 text-center">
      <Clock class="mx-auto mb-2 h-6 w-6 text-primary" />
      <p class="font-mojangles text-2xl text-foreground">{grouped.upcomingEvents.length}</p>
      <p class="text-xs text-muted">Upcoming</p>
    </div>
    <div class="card-surface p-5 text-center">
      <Trophy class="mx-auto mb-2 h-6 w-6 text-accent" />
      <p class="font-mojangles text-2xl text-foreground">{grouped.completedEvents.length}</p>
      <p class="text-xs text-muted">Completed</p>
    </div>
  </div>

  {#if loading}
    <div class="mt-10 grid gap-6 md:grid-cols-2" aria-hidden="true">
      {#each [1, 2] as item (item)}
        <div class="card-surface space-y-3 p-6">
          <div class="skeleton h-4 w-1/3"></div>
          <div class="skeleton h-6 w-2/3"></div>
          <div class="skeleton h-16 w-full"></div>
        </div>
      {/each}
    </div>
  {/if}

  {#if liveEvents.length > 0}
    <section class="mt-12" aria-labelledby="live-events-title">
      <h2 id="live-events-title" class="mb-6 flex items-center gap-3 font-mojangles text-xl text-foreground">
        <span class="h-2.5 w-2.5 animate-pulse rounded-full bg-destructive"></span> HAPPENING NOW
      </h2>
      <div class="grid gap-6 md:grid-cols-2">
        {#each liveEvents as event (event.id)}
          <EventCard {event} variant="live" {now} />
        {/each}
      </div>
    </section>
  {/if}

  {#if upcomingEvents.length > 0}
    <section class="mt-12" aria-labelledby="upcoming-events-title">
      <h2 id="upcoming-events-title" class="mb-6 flex items-center gap-3 font-mojangles text-xl text-foreground">
        <Clock class="h-5 w-5 text-primary" /> UPCOMING EVENTS
      </h2>
      <div class="grid gap-6 md:grid-cols-2">
        {#each upcomingEvents as event (event.id)}
          <EventCard {event} variant="upcoming" {now} />
        {/each}
      </div>
    </section>
  {/if}

  {#if completedEvents.length > 0}
    <section class="mt-12" aria-labelledby="past-events-title">
      <h2 id="past-events-title" class="mb-6 flex items-center gap-3 font-mojangles text-xl text-foreground">
        <Trophy class="h-5 w-5 text-accent" /> PAST EVENTS
      </h2>
      <div class="space-y-4">
        {#each completedEvents as event (event.id)}
          <EventCard {event} variant="completed" {now} />
        {/each}
      </div>
    </section>
  {/if}

  {#if searchQuery.trim() && liveEvents.length + upcomingEvents.length + completedEvents.length === 0}
    <div class="card-surface mt-12 p-10 text-center">
      <Search class="mx-auto mb-3 h-10 w-10 text-muted/50" />
      <p class="text-sm text-muted">No events found matching “{searchQuery}”</p>
    </div>
  {/if}

  <p class="mt-12 text-center text-xs text-muted">
    Event data sourced from the <a href="https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe" target="_blank" rel="noopener noreferrer" class="text-primary link-underline">Unstable Universe Wiki</a> and YouTube creator channels.
  </p>
</div>
