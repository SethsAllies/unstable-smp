<script lang="ts">
  import { Clock, ExternalLink, Gift, Radio, Users } from 'lucide-svelte';
  import BrandGlyph from './BrandGlyph.svelte';
  import { formatDate } from '#lib/format.js';
  import type { SMPEvent } from '#lib/events.js';

  let {
    event,
    variant,
    now = Date.now()
  }: { event: SMPEvent; variant: 'live' | 'upcoming' | 'completed'; now?: number } = $props();

  const typeColors: Record<SMPEvent['type'], string> = {
    PvP: 'border-destructive/30 bg-destructive/15 text-destructive',
    Lore: 'border-primary/30 bg-primary/15 text-primary',
    Challenge: 'border-accent/30 bg-accent/15 text-accent',
    Tournament: 'border-tier-diamond/30 bg-tier-diamond/15 text-tier-diamond'
  };

  function timeUntil(dateStr: string) {
    const diff = new Date(dateStr).getTime() - now;
    if (diff <= 0) return 'Now';
    const days = Math.floor(diff / 86_400_000);
    const hours = Math.floor((diff % 86_400_000) / 3_600_000);
    return days > 0 ? `${days}d ${hours}h` : `${hours}h`;
  }
</script>

<article
  class="card-surface card-interactive relative overflow-hidden p-6 {variant === 'live'
    ? 'border-destructive/50'
    : variant === 'upcoming'
      ? 'border-primary/30'
      : 'opacity-90 hover:opacity-100'}"
>
  <div class="mb-3 flex flex-wrap items-center gap-2">
    {#if variant === 'live'}
      <span class="inline-flex items-center gap-1.5 rounded-full bg-destructive px-2.5 py-1 text-[10px] font-bold uppercase text-destructive-foreground">
        <Radio class="h-3 w-3" /> Live
      </span>
    {:else if variant === 'upcoming'}
      <span class="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase text-primary-foreground">
        <Clock class="h-3 w-3" /> {timeUntil(event.date)}
      </span>
    {:else}
      <span class="rounded-full bg-surface-2 px-2.5 py-1 text-[10px] font-bold uppercase text-muted">Ended</span>
    {/if}
    <span class="text-xs text-muted">{formatDate(event.date)}</span>
    {#if event.source === 'youtube'}
      <BrandGlyph name="youtube" class="h-3.5 w-3.5 text-destructive" />
    {/if}
    <span class="ml-auto rounded-lg border px-2.5 py-1 text-xs font-medium {typeColors[event.type]}">{event.type}</span>
  </div>

  <h3 class="font-mojangles text-lg text-foreground">{event.name}</h3>
  <p class="mt-2 text-sm leading-6 text-muted">{event.description}</p>

  <div class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
    <span class="inline-flex items-center gap-2 text-muted">
      <Users class="h-4 w-4" /> {event.participants.length} participant{event.participants.length === 1 ? '' : 's'}
    </span>
    <span class="inline-flex items-center gap-2 text-accent">
      <Gift class="h-4 w-4" /> {event.rewards}
    </span>
  </div>

  <div class="mt-4 flex flex-wrap gap-2">
    {#each event.participants.slice(0, 5) as participant (participant)}
      <span class="rounded-md bg-surface-2/70 px-2 py-1 text-xs text-foreground">{participant}</span>
    {/each}
    {#if event.participants.length > 5}
      <span class="rounded-md bg-surface-2/70 px-2 py-1 text-xs text-muted">+{event.participants.length - 5} more</span>
    {/if}
  </div>

  {#if variant === 'completed' && event.winners.length > 0}
    <div class="mt-4 border-t border-border/60 pt-4">
      <p class="text-[11px] uppercase tracking-wider text-muted">Winner</p>
      <p class="mt-1 font-mojangles text-base text-primary">{event.winners.join(', ')}</p>
    </div>
  {/if}

  {#if event.videoId}
    <a
      href={`https://www.youtube.com/watch?v=${event.videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      class="mt-4 inline-flex items-center gap-2 text-sm text-primary link-underline"
    >
      <ExternalLink class="h-4 w-4" /> Watch on YouTube
    </a>
  {/if}
</article>
