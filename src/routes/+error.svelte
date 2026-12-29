<script lang="ts">
  import { page } from '$app/state';
  import { Compass, Home } from 'lucide-svelte';
  import { href } from '#lib/nav.js';

  const isNotFound = $derived(page.status === 404);
</script>

<svelte:head>
  <title>{isNotFound ? 'Page not found' : 'Something went wrong'} — Unstable SMP</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
  <div class="card-surface w-full p-8 md:p-12">
    <p class="eyebrow text-accent">{page.status}</p>
    <h1 class="mt-3 font-mojangles text-3xl text-foreground md:text-4xl">
      {isNotFound ? 'LOST IN THE UNIVERSE' : 'UNSTABLE GLITCH'}
    </h1>
    <p class="mx-auto mt-4 max-w-md text-sm leading-6 text-muted">
      {isNotFound
        ? 'This page is not part of the Unstable SMP dashboard. Head back to the homepage or explore the roster.'
        : page.error?.message || 'Something went wrong while loading this page. Please try again.'}
    </p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <a
        href={href('')}
        class="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
      >
        <Home class="h-4 w-4" /> Back to dashboard
      </a>
      <a
        href={href('players')}
        class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-5 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/50"
      >
        <Compass class="h-4 w-4" /> Explore players
      </a>
    </div>
  </div>
</div>
