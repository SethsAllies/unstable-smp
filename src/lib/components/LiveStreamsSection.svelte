<script lang="ts">
  import { onMount } from 'svelte';
  import { Clock, ExternalLink, Radio, Users } from 'lucide-svelte';
  import { invokeYouTube, type LiveStream } from '#lib/youtube.js';
  import { compactNumber, timeAgo } from '#lib/format.js';

  let streams = $state<LiveStream[]>([]);
  let loading = $state(true);
  let error = $state<string | null>(null);

  async function loadStreams() {
    try {
      const data = await invokeYouTube({ action: 'getLiveStreams' });
      if (Array.isArray(data?.streams)) {
        streams = data.streams;
        error = null;
      } else {
        error = 'YouTube returned an unexpected live-stream response.';
      }
    } catch (err) {
      error = err instanceof Error ? err.message : 'Failed to fetch live streams.';
    } finally {
      loading = false;
    }
  }

  onMount(() => {
    void loadStreams();
    const timer = setInterval(() => void loadStreams(), 60_000);
    return () => clearInterval(timer);
  });

  const liveNow = $derived(streams.filter((stream) => stream.isLive));
  const upcoming = $derived(streams.filter((stream) => stream.isUpcoming));
</script>

<section aria-labelledby="live-streams-title">
  <div class="mb-6 flex flex-wrap items-center gap-3">
    <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/15">
      <Radio class="h-4 w-4 text-destructive" />
    </span>
    <h3 id="live-streams-title" class="font-mojangles text-xl text-foreground">LIVE STREAMS</h3>
    {#if liveNow.length > 0}
      <span class="flex items-center gap-2 text-sm">
        <span class="h-2 w-2 animate-pulse rounded-full bg-destructive"></span>
        <span class="text-destructive">{liveNow.length} LIVE NOW</span>
      </span>
    {/if}
  </div>

  {#if loading}
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {#each [1, 2, 3] as item (item)}
        <div class="card-surface overflow-hidden">
          <div class="skeleton aspect-video rounded-none"></div>
          <div class="space-y-2 p-4">
            <div class="skeleton h-4 w-3/4"></div>
            <div class="skeleton h-3 w-1/2"></div>
          </div>
        </div>
      {/each}
    </div>
  {:else if error}
    <div class="card-surface p-6">
      <p role="alert" class="text-sm text-muted">
        <span class="font-semibold text-foreground">Live stream detection is unavailable.</span>
        {error}
      </p>
    </div>
  {:else if streams.length === 0}
    <div class="card-surface p-8 text-center">
      <Radio class="mx-auto mb-3 h-10 w-10 text-muted/50" />
      <p class="text-sm text-muted">No creators are currently live</p>
      <p class="mt-1 text-xs text-muted/80">Check back later for live content</p>
    </div>
  {:else}
    <div class="space-y-6">
      {#if liveNow.length > 0}
        <div>
          <h4 class="mb-4 flex items-center gap-2 text-sm font-bold text-destructive">
            <span class="h-2 w-2 animate-pulse rounded-full bg-destructive"></span> HAPPENING NOW
          </h4>
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {#each liveNow as stream (stream.videoId)}
              {@render streamCard(stream)}
            {/each}
          </div>
        </div>
      {/if}
      {#if upcoming.length > 0}
        <div>
          <h4 class="mb-4 flex items-center gap-2 text-sm font-bold text-muted">
            <Clock class="h-4 w-4" /> SCHEDULED STREAMS
          </h4>
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {#each upcoming as stream (stream.videoId)}
              {@render streamCard(stream)}
            {/each}
          </div>
        </div>
      {/if}
    </div>
  {/if}
</section>

{#snippet streamCard(stream: LiveStream)}
  <a
    href={`https://youtube.com/watch?v=${stream.videoId}`}
    target="_blank"
    rel="noopener noreferrer"
    class="card-surface card-interactive card-hover group block overflow-hidden"
  >
    <div class="relative aspect-video overflow-hidden">
      <img
        src={stream.thumbnailFallback || stream.thumbnail}
        alt={stream.title}
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
      {#if stream.isLive}
        <span class="absolute left-2 top-2 flex items-center gap-1.5 rounded-md bg-destructive px-2 py-1 text-xs font-bold text-destructive-foreground">
          <span class="h-2 w-2 animate-pulse rounded-full bg-current"></span> LIVE
        </span>
      {:else}
        <span class="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-background/85 px-2 py-1 text-xs font-bold text-foreground">
          <Clock class="h-3 w-3" /> UPCOMING
        </span>
      {/if}
      <span
        class="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity group-hover:opacity-100"
      >
        <span class="flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-semibold text-destructive-foreground">
          <ExternalLink class="h-4 w-4" /> {stream.isLive ? 'Watch Live' : 'Set Reminder'}
        </span>
      </span>
    </div>
    <div class="p-4">
      <div class="flex items-start gap-3">
        {#if stream.profileImage}
          <img
            src={stream.profileImage}
            alt=""
            class="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-destructive/40"
            loading="lazy"
          />
        {/if}
        <div class="min-w-0 flex-1">
          <h5 class="line-clamp-2 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
            {stream.title}
          </h5>
          <p class="mt-1 text-sm text-muted">{stream.creatorName}</p>
          {#if stream.isLive}
            <div class="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
              {#if stream.concurrentViewers}
                <span class="inline-flex items-center gap-1 font-medium text-destructive">
                  <Users class="h-3 w-3" /> {compactNumber(Number.parseInt(stream.concurrentViewers, 10) || 0)} watching
                </span>
              {/if}
              {#if stream.startedAt}
                <span>Started {timeAgo(stream.startedAt)}</span>
              {/if}
            </div>
          {:else if stream.isUpcoming && stream.scheduledStart}
            <p class="mt-1 text-xs text-muted">Scheduled for {new Date(stream.scheduledStart).toLocaleDateString()}</p>
          {/if}
        </div>
      </div>
    </div>
  </a>
{/snippet}
