<script lang="ts">
  import { page } from '$app/state';
  import { ArrowLeft, ExternalLink, Loader2 } from 'lucide-svelte';
  import BrandGlyph from '#lib/components/BrandGlyph.svelte';
  import CreatorCard from '#lib/components/CreatorCard.svelte';
  import { findChannelByName, findCreator } from '#lib/creators.js';
  import { href } from '#lib/nav.js';
  import { youtube } from '#lib/youtubeState.svelte.js';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const creator = $derived(findCreator(data.username)!);
  const channel = $derived(findChannelByName(youtube.channels, creator.name));

  const socials = $derived(
    [
      { name: 'youtube', label: 'YouTube', url: creator.youtube },
      { name: 'twitter', label: 'Twitter / X', url: creator.twitter },
      { name: 'instagram', label: 'Instagram', url: creator.instagram },
      { name: 'discord', label: 'Discord', url: creator.discord }
    ].filter((link): link is { name: 'youtube' | 'twitter' | 'instagram' | 'discord'; label: string; url: string } => !!link.url)
  );
</script>

<svelte:head>
  <title>{creator.name} — Unstable SMP Creator Profile</title>
  <meta
    name="description"
    content={`${creator.name} (${creator.role}) on Unstable SMP — live YouTube statistics and social links.`}
  />
  <link rel="canonical" href={`${page.url.origin}${page.url.pathname}`} />
</svelte:head>

<div class="mx-auto max-w-3xl px-4 py-10 sm:px-6">
  <a href={href('creators')} class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary">
    <ArrowLeft class="h-4 w-4" /> All creators
  </a>

  <div class="mt-6">
    <CreatorCard {creator} {channel} loading={youtube.channelsLoading} profileLink={false} />
  </div>

  {#if youtube.channelsError}
    <p role="alert" class="mt-5 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
      Live channel stats are unavailable: {youtube.channelsError}
    </p>
  {:else if youtube.channelsLoading && !channel}
    <p class="mt-5 inline-flex items-center gap-2 text-xs text-muted">
      <Loader2 class="h-4 w-4 animate-spin" /> Loading live channel statistics…
    </p>
  {/if}

  <section aria-labelledby="social-links-title" class="card-surface mt-8 p-6">
    <h2 id="social-links-title" class="font-mojangles text-lg text-foreground">Social Links</h2>
    <div class="mt-4 grid gap-3">
      {#each socials as social (social.name)}
        <a
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-3 rounded-xl border border-border/60 bg-surface-2/40 p-3 transition-colors hover:border-primary/40 hover:bg-surface-2"
        >
          <BrandGlyph name={social.name} class="h-5 w-5 text-primary" />
          <span class="text-sm text-foreground">{social.label}</span>
          <ExternalLink class="ml-auto h-4 w-4 text-muted" />
        </a>
      {/each}
      {#each creator.extraLinks ?? [] as link (link.name)}
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-3 rounded-xl border border-border/60 bg-surface-2/40 p-3 transition-colors hover:border-accent/40 hover:bg-surface-2"
        >
          <span class="flex h-5 w-5 items-center justify-center rounded-md bg-accent/20 font-mojangles text-[10px] text-accent">Z</span>
          <span class="text-sm text-foreground">{link.name}</span>
          <ExternalLink class="ml-auto h-4 w-4 text-muted" />
        </a>
      {/each}
    </div>
  </section>

  <p class="mt-6 text-center text-xs text-muted">
    {creator.role} · <a href={href('players')} class="text-primary link-underline">View the full player roster</a>
  </p>
</div>
