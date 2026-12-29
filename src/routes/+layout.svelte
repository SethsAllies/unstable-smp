<script lang="ts">
  import '../app.css';
  import '@fontsource-variable/outfit';
  import { onMount } from 'svelte';
  import { onNavigate } from '$app/navigation';
  import { navigating, page } from '$app/state';
  import AnniversaryAnnouncement from '#lib/components/AnniversaryAnnouncement.svelte';
  import Footer from '#lib/components/Footer.svelte';
  import Header from '#lib/components/Header.svelte';
  import Toaster from '#lib/components/Toaster.svelte';
  import { auth } from '#lib/auth.svelte.js';
  import { themeStore } from '#lib/theme.svelte.js';
  import { youtube } from '#lib/youtubeState.svelte.js';
  import type { LayoutProps } from './$types';

  let { data, children }: LayoutProps = $props();

  const canonicalUrl = $derived(`${page.url.origin}${page.url.pathname}`);

  onMount(() => {
    themeStore.start();
    auth.start();
    youtube.start();
  });

  // Smooth native page transitions where the browser supports them.
  onNavigate((navigation) => {
    if (!document.startViewTransition) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return new Promise<void>((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<svelte:head>
  <title>Unstable SMP — 1-Year Anniversary Edition</title>
  <meta
    name="description"
    content="Unstable SMP is a Minecraft Survival Multiplayer experience and content creator series. Explore creators, players, events, lore, live stats and the one-year anniversary archive."
  />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:site_name" content="Unstable SMP" />
  <meta property="og:title" content="Unstable SMP — 1-Year Anniversary Edition" />
  <meta
    property="og:description"
    content="Explore creators, players, events, lore, live stats and the verified first year of Unstable SMP."
  />
  <meta
    property="og:image"
    content="https://storage.googleapis.com/gpt-engineer-file-uploads/vnxprVawTkYntGSC5l4Skme4WuU2/social-images/social-1765731205221-file_000000005a8871f89621dbc3adb45fd1.png"
  />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Unstable SMP — 1-Year Anniversary Edition" />
  <meta
    name="twitter:description"
    content="Explore creators, players, events, lore, live stats and the verified first year of Unstable SMP."
  />
</svelte:head>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
>
  Skip to content
</a>

{#if navigating.to}
  <div class="fixed inset-x-0 top-0 z-[130] h-0.5 overflow-hidden bg-transparent" aria-hidden="true">
    <div class="h-full w-1/3 animate-pulse bg-primary"></div>
  </div>
{/if}

<AnniversaryAnnouncement
  launchDate={data.anniversary.launchDate}
  anniversaryDate={data.anniversary.anniversaryDate}
/>

<Header />

<main id="main-content" class="min-h-[60vh]">
  {@render children()}
</main>

<Footer />
<Toaster />
