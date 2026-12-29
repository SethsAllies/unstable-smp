<script lang="ts">
  import { BarChart3, TrendingUp } from 'lucide-svelte';
  import BarChart from './charts/BarChart.svelte';
  import LineChart from './charts/LineChart.svelte';
  import { cumulativeMonthlySeries } from '#lib/stats.js';
  import type { ChangelogRow, EnrichedPlayer, LoreEventRow, NewsArticleRow, WikiArticleRow } from '#lib/types.js';

  let {
    players,
    wiki,
    news,
    lore,
    changelog
  }: {
    players: EnrichedPlayer[];
    wiki: Pick<WikiArticleRow, 'last_updated' | 'category'>[];
    news: Pick<NewsArticleRow, 'published_at'>[];
    lore: Pick<LoreEventRow, 'event_date'>[];
    changelog: Pick<ChangelogRow, 'published_at'>[];
  } = $props();

  let tab = $state<'players' | 'roster' | 'archive'>('players');

  const tabs = [
    { key: 'players', label: 'Player stats' },
    { key: 'roster', label: 'Player count history' },
    { key: 'archive', label: 'Archive growth' }
  ] as const;

  const legend = [
    { name: 'PvP score', color: 'var(--primary)' },
    { name: 'Event score', color: 'var(--accent)' },
    { name: 'Lore points', color: 'var(--tier-diamond)' }
  ];

  const playerRows = $derived(
    [...players]
      .sort((a, b) => b.overall - a.overall)
      .slice(0, 6)
      .map((player) => ({
        label: player.display_name,
        segments: [
          { name: 'PvP score', value: player.pvp_score ?? 0 },
          { name: 'Event score', value: player.event_score ?? 0 },
          { name: 'Lore points', value: player.lore_points ?? 0 }
        ]
      }))
  );

  // Real timestamps only: cumulative roster profiles recorded per month.
  const rosterSeries = $derived(cumulativeMonthlySeries(players.map((player) => player.created_at), 13));

  // Real timestamps only: every archive record (wiki revisions, news, lore, changelog).
  const archiveSeries = $derived(
    cumulativeMonthlySeries(
      [
        ...wiki.map((item) => item.last_updated),
        ...news.map((item) => item.published_at),
        ...lore.map((item) => item.event_date),
        ...changelog.map((item) => item.published_at)
      ],
      13
    )
  );

  const archiveBreakdown = $derived([
    { label: 'Wiki articles', value: wiki.length },
    { label: 'News updates', value: news.length },
    { label: 'Lore entries', value: lore.length },
    { label: 'Changelog releases', value: changelog.length }
  ]);
</script>

<section aria-labelledby="stats-charts-title">
  <div class="mb-6 flex items-center gap-3">
    <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
      <TrendingUp class="h-4 w-4 text-primary" />
    </span>
    <div>
      <h3 id="stats-charts-title" class="font-mojangles text-xl text-foreground">STATS &amp; TRENDS</h3>
      <p class="mt-1 text-xs text-muted">Charts are computed from records stored in the database — no estimates.</p>
    </div>
  </div>

  <div class="card-surface overflow-hidden">
    <div class="flex flex-wrap border-b border-border/70" role="tablist" aria-label="Statistics views">
      {#each tabs as item (item.key)}
        <button
          type="button"
          role="tab"
          aria-selected={tab === item.key}
          onclick={() => (tab = item.key)}
          class="flex-1 px-3 py-3 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm {tab === item.key
            ? 'border-b-2 border-primary bg-primary/5 text-primary'
            : 'text-muted hover:text-foreground'}"
        >
          {item.label}
        </button>
      {/each}
    </div>

    <div class="p-4 md:p-6">
      {#if tab === 'players'}
        <BarChart rows={playerRows} {legend} emptyLabel="No player records were returned." />
      {:else if tab === 'roster'}
        <LineChart points={rosterSeries} valueLabel="players tracked" />
        <p class="mt-3 text-xs leading-5 text-muted">
          Cumulative roster profiles by the month they were recorded in the database (players.created_at). No
          earlier snapshots exist, so the history begins with the first recorded profiles.
        </p>
      {:else}
        <div class="mb-4 grid grid-cols-2 gap-2 md:grid-cols-4">
          {#each archiveBreakdown as item (item.label)}
            <div class="rounded-xl border border-border/60 bg-surface-2/40 px-3 py-2">
              <p class="font-mojangles text-lg text-foreground">{item.value}</p>
              <p class="text-[11px] text-muted">{item.label}</p>
            </div>
          {/each}
        </div>
        <LineChart points={archiveSeries} valueLabel="archive records" color="var(--accent)" />
        <p class="mt-3 text-xs leading-5 text-muted">
          Total archived records (wiki revisions, news updates, lore timeline entries and changelog releases) by the
          month each record's timestamp falls in.
        </p>
      {/if}
    </div>
  </div>
</section>
