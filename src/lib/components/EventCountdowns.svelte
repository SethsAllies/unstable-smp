<script lang="ts">
  import { onMount } from 'svelte';
  import { Calendar, Clock, Zap } from 'lucide-svelte';
  import type { SMPEvent } from '#lib/events.js';
  import { formatShortDate } from '#lib/format.js';

  let { events }: { events: SMPEvent[] } = $props();

  let now = $state(Date.now());

  onMount(() => {
    const timer = setInterval(() => (now = Date.now()), 1000);
    return () => clearInterval(timer);
  });

  const upcoming = $derived(
    events
      .filter((event) => event.status === 'Upcoming' && new Date(event.date).getTime() > now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .flatMap((event) => {
        const time = parts(event.date);
        return time ? [{ ...event, time }] : [];
      })
  );

  function parts(target: string) {
    const diff = new Date(target).getTime() - now;
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff % 86_400_000) / 3_600_000),
      minutes: Math.floor((diff % 3_600_000) / 60_000),
      seconds: Math.floor((diff % 60_000) / 1000)
    };
  }

  const typeColor: Record<string, string> = {
    PvP: 'text-destructive',
    Lore: 'text-primary',
    Challenge: 'text-accent',
    Tournament: 'text-tier-diamond'
  };
</script>

{#if upcoming.length > 0}
  <div>
    <h3 class="mb-4 flex items-center gap-2 font-mojangles text-lg text-foreground">
      <Clock class="h-5 w-5 text-accent" /> EVENT COUNTDOWNS
      <Zap class="h-3.5 w-3.5 animate-pulse text-accent" />
    </h3>
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {#each upcoming as event (event.id)}
        <article class="card-surface card-interactive card-hover p-5">
            <div class="mb-2 flex items-center justify-between">
              <span class="text-[10px] font-bold uppercase tracking-wider {typeColor[event.type] ?? 'text-primary'}">
                {event.type}
              </span>
              <span class="inline-flex items-center gap-1.5 text-[10px] text-muted">
                <Calendar class="h-3 w-3" /> {formatShortDate(event.date)}
              </span>
            </div>
            <h4 class="text-sm font-bold text-foreground">{event.name}</h4>
            <p class="mb-4 mt-1 line-clamp-2 text-xs leading-5 text-muted">{event.description}</p>
            <div class="flex items-center justify-center gap-3 rounded-xl border border-border/40 bg-surface-2/50 p-3">
              {#each [['days', 'Days'], ['hours', 'Hrs'], ['minutes', 'Min'], ['seconds', 'Sec']] as const as [key, label], index (key)}
                {#if index > 0}
                  <span class="text-lg font-bold text-muted/40">:</span>
                {/if}
                <span class="flex flex-col items-center">
                  <span class="font-mojangles text-xl leading-none text-foreground tabular-nums">
                    {String(event.time[key]).padStart(2, '0')}
                  </span>
                  <span class="mt-1 text-[10px] uppercase tracking-wider text-muted">{label}</span>
                </span>
              {/each}
            </div>
        </article>
      {/each}
    </div>
  </div>
{/if}
