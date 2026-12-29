<script lang="ts">
  import { ArrowUpRight, Swords } from 'lucide-svelte';
  import BrandGlyph from './BrandGlyph.svelte';
  import { initials, splitSourceNote } from '#lib/format.js';
  import type { EnrichedPlayer } from '#lib/types.js';

  let { player, rank }: { player: EnrichedPlayer; rank: number } = $props();

  let imageFailed = $state(false);

  const bio = $derived(splitSourceNote(player.bio));

  const tierStyles: Record<string, string> = {
    Bronze: 'border-tier-bronze/40 bg-tier-bronze/15 text-tier-bronze',
    Silver: 'border-tier-silver/40 bg-tier-silver/15 text-tier-silver',
    Gold: 'border-tier-gold/40 bg-tier-gold/15 text-tier-gold',
    Diamond: 'border-tier-diamond/40 bg-tier-diamond/15 text-tier-diamond'
  };

  const socialLinks = $derived(
    [
      { name: 'youtube', url: player.youtube_url },
      { name: 'twitter', url: player.twitter_url },
      { name: 'instagram', url: player.instagram_url },
      { name: 'twitch', url: player.twitch_url }
    ].filter((link): link is { name: 'youtube' | 'twitter' | 'instagram' | 'twitch'; url: string } => !!link.url)
  );

  const stats = $derived([
    { label: 'PVP SCORE', value: player.pvp_score ?? 0, tone: 'text-primary' },
    { label: 'EVENT SCORE', value: player.event_score ?? 0, tone: 'text-accent' },
    { label: 'WIN RATE', value: `${player.winRate}%`, tone: 'text-tier-diamond' },
    { label: 'K/D RATIO', value: player.kd, tone: 'text-destructive' }
  ]);
</script>

<article class="card-surface card-interactive card-hover relative flex h-full flex-col p-6">
  <span
    class="absolute -left-2 -top-2 flex h-9 min-w-9 items-center justify-center rounded-xl bg-primary px-2 font-mojangles text-xs text-primary-foreground shadow-lg shadow-primary/20"
    aria-label={`Rank ${rank}`}
  >
    #{rank}
  </span>

  <div class="mb-4 mt-3 flex items-center gap-4">
    <div class="relative shrink-0">
      {#if player.profile_image && !imageFailed}
        <img
          src={player.profile_image}
          alt={`${player.display_name} avatar`}
          class="h-16 w-16 rounded-2xl object-cover ring-2 ring-border"
          loading="lazy"
          onerror={() => (imageFailed = true)}
        />
      {:else}
        <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 font-mojangles text-xl text-primary ring-2 ring-primary/25">
          {initials(player.display_name)}
        </div>
      {/if}
      {#if player.is_online}
        <span class="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-surface bg-primary" title="Online"></span>
      {/if}
    </div>
    <div class="min-w-0">
      <h3 class="truncate font-mojangles text-base text-foreground">{player.display_name}</h3>
      <p class="truncate text-sm text-muted">@{player.username}</p>
      <p class="truncate text-xs text-accent">{player.role || 'Roster profile'}</p>
    </div>
  </div>

  <div class="mb-4 flex flex-wrap gap-2">
    {#if player.tier}
      <span class="rounded-lg border px-2.5 py-1 text-xs font-semibold {tierStyles[player.tier] ?? 'border-border bg-surface-2 text-muted'}">
        {player.tier}
      </span>
    {/if}
    {#if player.team}
      <span class="rounded-lg bg-surface-2 px-2.5 py-1 text-xs text-foreground">{player.team}</span>
    {/if}
    {#if player.is_creator}
      <span class="rounded-lg bg-primary/15 px-2.5 py-1 text-xs text-primary">Creator</span>
    {/if}
    {#if player.subscriber_count}
      <span class="rounded-lg bg-surface-2 px-2.5 py-1 text-xs text-muted">{player.subscriber_count} subscribers</span>
    {/if}
  </div>

  <dl class="mb-4 grid grid-cols-2 gap-2">
    {#each stats as stat (stat.label)}
      <div class="rounded-xl bg-surface-2/50 p-3">
        <dt class="text-[10px] tracking-wider text-muted">{stat.label}</dt>
        <dd class="mt-1 font-mojangles text-lg leading-none {stat.tone}">{stat.value}</dd>
      </div>
    {/each}
  </dl>

  <div class="mb-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
    <p class="flex items-center justify-between text-[11px] text-muted">
      <span>OVERALL RANK SCORE</span>
      <span class="text-muted/80">0.5 PvP · 0.3 Event · 0.2 Lore</span>
    </p>
    <p class="mt-1 font-mojangles text-xl text-primary text-glow-primary">{player.overall}</p>
  </div>

  <div class="mb-4 grid grid-cols-4 gap-2 text-center">
    {#each [['Kills', player.kills], ['Deaths', player.deaths], ['Wins', player.wins], ['Losses', player.losses]] as const as [label, value], index (label)}
      <div class="rounded-lg bg-surface-2/40 px-2 py-1.5">
        <p class="font-mojangles text-sm text-foreground">{value ?? 0}</p>
        <p class="text-[10px] text-muted">{label}</p>
      </div>
    {/each}
  </div>

  {#if bio.summary}
    <p class="mb-3 line-clamp-4 text-sm leading-6 text-muted">{bio.summary}</p>
    {#if bio.source}
      <p class="mb-3 text-[11px] text-muted/80">{bio.source}</p>
    {/if}
  {/if}

  {#if socialLinks.length > 0}
    <div class="mt-auto flex gap-2">
      {#each socialLinks as link (link.name)}
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-2/70 text-muted transition-colors hover:bg-primary/15 hover:text-primary"
          aria-label={`${player.display_name} on ${link.name}`}
        >
          <BrandGlyph name={link.name} />
        </a>
      {/each}
    </div>
  {/if}
</article>
