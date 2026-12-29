<script lang="ts">
  import BrandGlyph from './BrandGlyph.svelte';
  import { initials, splitSourceNote } from '#lib/format.js';
  import type { PlayerRow } from '#lib/types.js';

  let { player }: { player: PlayerRow } = $props();

  let imageFailed = $state(false);

  const bio = $derived(splitSourceNote(player.bio));

  const socialLinks = $derived(
    [
      { name: 'youtube', url: player.youtube_url },
      { name: 'twitter', url: player.twitter_url },
      { name: 'instagram', url: player.instagram_url },
      { name: 'twitch', url: player.twitch_url }
    ].filter((link): link is { name: 'youtube' | 'twitter' | 'instagram' | 'twitch'; url: string } => !!link.url)
  );
</script>

<article class="card-surface card-interactive card-hover relative flex h-full flex-col p-6">
  <div class="mb-4 flex items-center gap-4">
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
