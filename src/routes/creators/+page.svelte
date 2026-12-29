<script lang="ts">
  import { page } from '$app/state';
  import { Clapperboard, Loader2, RefreshCw, Wrench } from 'lucide-svelte';
  import CreatorCard from '#lib/components/CreatorCard.svelte';
  import { DASHBOARD_CREATOR, OFFICIAL_CREATORS, findChannelByName } from '#lib/creators.js';
  import { youtube } from '#lib/youtubeState.svelte.js';
</script>

<svelte:head>
  <title>Creators — Unstable SMP Anniversary Edition</title>
  <meta
    name="description"
    content="Official Unstable SMP creators with live YouTube subscriber counts, total views, channel links and profiles."
  />
  <link rel="canonical" href={`${page.url.origin}${page.url.pathname}`} />
</svelte:head>

<div class="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
  <header class="flex flex-wrap items-end justify-between gap-4">
    <div class="max-w-2xl">
      <p class="eyebrow text-primary">CREATOR HQ</p>
      <h1 class="mt-3 flex items-center gap-3 font-mojangles text-3xl text-foreground md:text-4xl">
        <Clapperboard class="h-7 w-7 text-primary" /> Official Creators
      </h1>
      <p class="mt-3 text-sm leading-6 text-muted md:text-base">
        Live subscriber counts and total views come straight from the public YouTube Data API through the existing
        Unstable SMP YouTube integration. Select a creator to open their profile.
      </p>
    </div>
    <button
      type="button"
      onclick={() => youtube.refresh()}
      disabled={youtube.channelsLoading}
      class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/50 disabled:opacity-50"
    >
      <RefreshCw class="h-4 w-4 {youtube.channelsLoading ? 'animate-spin' : ''}" />
      Refresh stats
    </button>
  </header>

  {#if youtube.channelsError}
    <p role="alert" class="mt-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
      Live stats could not be loaded: {youtube.channelsError}
    </p>
  {:else if youtube.channelsLoading && youtube.channels.length === 0}
    <p class="mt-6 inline-flex items-center gap-2 text-xs text-muted">
      <Loader2 class="h-4 w-4 animate-spin" /> Loading live channel statistics…
    </p>
  {/if}

  <section aria-labelledby="official-creators" class="mt-10">
    <h2 id="official-creators" class="mb-6 font-mojangles text-xl text-foreground">Unstable SMP lineup</h2>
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

  <section aria-labelledby="dashboard-creator" class="mt-12">
    <div class="mb-6 flex items-center gap-3">
      <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15">
        <Wrench class="h-4 w-4 text-accent" />
      </span>
      <h2 id="dashboard-creator" class="font-mojangles text-xl text-foreground">Dashboard Creator</h2>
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
