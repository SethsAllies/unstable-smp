<script lang="ts">
  import { Clapperboard, Loader2, RefreshCw, Wrench } from 'lucide-svelte';
  import CreatorCard from './CreatorCard.svelte';
  import { DASHBOARD_CREATOR, OFFICIAL_CREATORS, findChannelByName } from '#lib/creators.js';
  import { youtube } from '#lib/youtubeState.svelte.js';
</script>

<div class="space-y-10">
  <section aria-labelledby="official-creators-title">
    <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
          <Clapperboard class="h-5 w-5 text-primary" />
        </span>
        <div>
          <h3 id="official-creators-title" class="font-mojangles text-xl text-foreground">OFFICIAL CREATORS</h3>
          <p class="mt-1 text-xs {youtube.channelsError ? 'text-destructive' : 'text-primary'}">
            {#if youtube.channelsError}
              Live channel stats unavailable
            {:else if youtube.channels.length > 0}
              ● LIVE YOUTUBE STATS
            {:else}
              Connecting to YouTube…
            {/if}
          </p>
        </div>
        {#if youtube.channelsLoading}
          <Loader2 class="h-4 w-4 animate-spin text-muted" aria-hidden="true" />
        {/if}
      </div>

      <div class="flex items-center gap-3">
        {#if youtube.lastUpdated}
          <span class="hidden text-xs text-muted sm:inline">
            Updated {youtube.lastUpdated.toLocaleTimeString()}
          </span>
        {/if}
        <button
          type="button"
          onclick={() => youtube.refresh()}
          disabled={youtube.channelsLoading}
          aria-label="Refresh creator statistics"
          class="rounded-xl border border-border/70 bg-surface-2/50 p-2.5 text-muted transition-all hover:border-primary/40 hover:text-primary disabled:opacity-50"
        >
          <RefreshCw class="h-4 w-4 {youtube.channelsLoading ? 'animate-spin' : ''}" />
        </button>
      </div>
    </div>

    {#if youtube.channelsError}
      <p role="alert" class="mb-5 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
        Live channel stats are unavailable: {youtube.channelsError}
      </p>
    {/if}

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {#each OFFICIAL_CREATORS as creator (creator.username)}
        <CreatorCard
          {creator}
          channel={findChannelByName(youtube.channels, creator.name)}
          loading={youtube.channelsLoading}
        />
      {/each}
    </div>
  </section>

  <section aria-labelledby="dashboard-creator-title" class="rounded-3xl border border-accent/20 bg-accent/5 p-5 md:p-7">
    <div class="mb-5 flex items-center gap-3">
      <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15">
        <Wrench class="h-4 w-4 text-accent" />
      </span>
      <div>
        <h3 id="dashboard-creator-title" class="font-mojangles text-lg text-foreground">BUILT BY THE COMMUNITY</h3>
        <p class="mt-1 text-xs text-muted">Meet the creator behind this dashboard.</p>
      </div>
    </div>
    <div class="max-w-sm">
      <CreatorCard
        creator={DASHBOARD_CREATOR}
        channel={findChannelByName(youtube.channels, DASHBOARD_CREATOR.name)}
        loading={youtube.channelsLoading}
      />
    </div>
  </section>
</div>
