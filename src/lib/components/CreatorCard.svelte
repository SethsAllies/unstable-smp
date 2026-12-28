<script lang="ts">
  import { ArrowUpRight, Check, Eye, Loader2, Users } from 'lucide-svelte';
  import BrandGlyph from './BrandGlyph.svelte';
  import type { Creator } from '#lib/creators.js';
  import type { YouTubeChannel } from '#lib/youtube.js';
  import { compactNumber, initials, parseRawCount } from '#lib/format.js';
  import { hrefRoute } from '#lib/nav.js';

  let {
    creator,
    channel,
    loading = false,
    profileLink = true
  }: {
    creator: Creator;
    channel?: YouTubeChannel;
    loading?: boolean;
    profileLink?: boolean;
  } = $props();

  let imageFailed = $state(false);

  const profileHref = $derived(hrefRoute('/creator/[username]', { username: creator.username }));
</script>

<article class="card-surface card-interactive card-hover flex h-full flex-col p-5">
  <div class="flex items-center gap-4">
    <div class="relative shrink-0">
      {#if loading && !channel}
        <div class="skeleton h-16 w-16 rounded-2xl"></div>
      {:else if channel?.profileImage && !imageFailed}
        <img
          src={channel.profileImage}
          alt={`${creator.name} channel avatar`}
          class="h-16 w-16 rounded-2xl object-cover ring-2 ring-primary/40"
          loading="lazy"
          onerror={() => (imageFailed = true)}
        />
      {:else}
        <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 font-mojangles text-xl text-primary ring-2 ring-primary/30">
          {initials(creator.name)}
        </div>
      {/if}
      <span
        class="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
        title="Official Unstable SMP creator"
      >
        <Check class="h-3 w-3" />
      </span>
    </div>

    <div class="min-w-0">
      <h3 class="truncate font-mojangles text-base text-foreground">{creator.name}</h3>
      <p class="truncate text-sm text-muted">@{creator.username}</p>
      <p class="truncate text-xs text-accent">{creator.role}</p>
    </div>
  </div>

  <dl class="mt-4 grid grid-cols-2 gap-2">
    <div class="rounded-xl bg-surface-2/60 px-3 py-2">
      <dt class="flex items-center gap-1 text-[11px] text-muted"><Users class="h-3 w-3" /> Subscribers</dt>
      <dd class="mt-0.5 font-mojangles text-sm text-primary">
        {#if loading && !channel}
          <Loader2 class="h-4 w-4 animate-spin" />
        {:else}
          {channel?.subscriberCount ?? '—'}
        {/if}
      </dd>
    </div>
    <div class="rounded-xl bg-surface-2/60 px-3 py-2">
      <dt class="flex items-center gap-1 text-[11px] text-muted"><Eye class="h-3 w-3" /> Total views</dt>
      <dd class="mt-0.5 font-mojangles text-sm text-accent">
        {#if loading && !channel}
          <Loader2 class="h-4 w-4 animate-spin" />
        {:else if channel?.viewCount}
          {compactNumber(parseRawCount(channel.viewCount))}
        {:else}
          —
        {/if}
      </dd>
    </div>
  </dl>

  <div class="mt-4 flex flex-1 items-end justify-between gap-2">
    <div class="flex gap-1.5">
      <a
        href={creator.youtube}
        target="_blank"
        rel="noopener noreferrer"
        class="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/15 text-destructive transition-colors hover:bg-destructive/25"
        aria-label={`${creator.name} on YouTube`}
      >
        <BrandGlyph name="youtube" />
      </a>
      {#if creator.twitter}
        <a
          href={creator.twitter}
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-tier-diamond/15 text-tier-diamond transition-colors hover:bg-tier-diamond/25"
          aria-label={`${creator.name} on X`}
        >
          <BrandGlyph name="twitter" />
        </a>
      {/if}
      {#if creator.instagram}
        <a
          href={creator.instagram}
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent transition-colors hover:bg-accent/25"
          aria-label={`${creator.name} on Instagram`}
        >
          <BrandGlyph name="instagram" />
        </a>
      {/if}
    </div>

    {#if profileLink}
      <a
        href={profileHref}
        class="inline-flex items-center gap-1 text-xs text-primary link-underline"
        aria-label={`View ${creator.name}'s profile`}
      >
        Profile <ArrowUpRight class="h-3.5 w-3.5" />
      </a>
    {/if}
  </div>
</article>
