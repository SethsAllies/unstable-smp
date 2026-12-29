<script lang="ts">
  import { page } from '$app/state';
  import { Gamepad2, Search } from 'lucide-svelte';
  import PlayerCard from '#lib/components/PlayerCard.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  let query = $state('');
  let tierFilter = $state<string | null>(null);

  const tiers = $derived([...new Set(data.players.map((player) => player.tier).filter((tier): tier is string => !!tier))]);

  const filtered = $derived.by(() => {
    const term = query.trim().toLowerCase();
    return data.players.filter((player) => {
      const matchesSearch =
        !term ||
        player.display_name.toLowerCase().includes(term) ||
        player.username.toLowerCase().includes(term) ||
        (player.role ?? '').toLowerCase().includes(term) ||
        (player.team ?? '').toLowerCase().includes(term);
      const matchesTier = !tierFilter || player.tier === tierFilter;
      return matchesSearch && matchesTier;
    });
  });
</script>

<svelte:head>
  <title>Players — Unstable SMP Anniversary Edition</title>
  <meta
    name="description"
    content="Browse the Unstable SMP roster: roles, tiers, PvP and event stats, wins, K/D ratios and biographies stored in the dashboard database."
  />
  <link rel="canonical" href={`${page.url.origin}${page.url.pathname}`} />
</svelte:head>

<div class="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
  <header class="max-w-2xl">
    <p class="eyebrow text-primary">THE ROSTER</p>
    <h1 class="mt-3 font-mojangles text-3xl text-foreground md:text-4xl">Players</h1>
    <p class="mt-3 text-sm leading-6 text-muted md:text-base">
      Every profile below is read live from the Unstable SMP database — roles, tiers, recorded PvP and event scores,
      win rates, K/D ratios and wiki-sourced biographies.
    </p>
  </header>

  <div class="card-surface mt-8 p-4">
    <div class="flex flex-col gap-4 md:flex-row md:items-center">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          placeholder="Search players by name, username, role, or team..."
          bind:value={query}
          class="field pl-10"
          aria-label="Search players"
        />
      </div>
      {#if tiers.length > 0}
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by tier">
          {#each tiers as tier (tier)}
            <button
              type="button"
              aria-pressed={tierFilter === tier}
              onclick={() => (tierFilter = tierFilter === tier ? null : tier)}
              class="rounded-lg px-3 py-2 text-xs font-medium transition-all {tierFilter === tier
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-2/60 text-muted hover:bg-surface-2 hover:text-foreground'}"
            >
              {tier}
            </button>
          {/each}
        </div>
      {/if}
    </div>
  </div>

  {#if data.error}
    <p role="alert" class="card-surface mt-6 border-destructive/30 p-5 text-sm text-destructive">
      Player profiles could not be loaded: {data.error}
    </p>
  {:else}
    <section aria-labelledby="all-players-title" class="mt-10">
      <h2 id="all-players-title" class="mb-6 flex items-center gap-3 font-mojangles text-xl text-foreground">
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
          <Gamepad2 class="h-4 w-4 text-primary" />
        </span>
        ALL PLAYER PROFILES
        <span class="text-sm font-normal text-muted">({filtered.length})</span>
      </h2>

      {#if filtered.length > 0}
        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {#each filtered as player, index (player.id)}
            <PlayerCard {player} rank={data.players.indexOf(player) + 1} />
          {/each}
        </div>
      {:else}
        <div class="card-surface p-10 text-center text-sm text-muted">
          No players found matching your search.
        </div>
      {/if}
    </section>
  {/if}

  <p class="mt-12 text-center text-xs text-muted">
    Data sourced from the Unstable SMP database, MCTiers, the Unstable Universe wiki and the community.
  </p>
</div>
