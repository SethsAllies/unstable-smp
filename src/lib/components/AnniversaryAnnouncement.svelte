<script lang="ts">
  import { onMount } from 'svelte';
  import { ChevronRight, Sparkles, X } from 'lucide-svelte';
  import { formatDate } from '#lib/format.js';
  import { href } from '#lib/nav.js';

  let { launchDate, anniversaryDate }: { launchDate: string; anniversaryDate: string } = $props();

  const storageKey = 'unstablesmp-anniversary-announcement';
  let dismissed = $state(false);

  onMount(() => {
    try {
      if (localStorage.getItem(storageKey) === anniversaryDate) dismissed = true;
    } catch {
      /* Storage blocked: keep the compact announcement visible. */
    }
  });

  function dismiss() {
    dismissed = true;
    try {
      localStorage.setItem(storageKey, anniversaryDate);
    } catch {
      /* Nothing else to do. */
    }
  }
</script>

{#if !dismissed}
  <aside
    aria-label="One-year anniversary announcement"
    class="relative z-40 border-b border-accent/25 bg-surface-2/90 text-foreground backdrop-blur"
  >
    <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 sm:px-6 lg:px-8">
      <span class="inline-flex items-center gap-1.5 text-accent">
        <Sparkles class="h-3.5 w-3.5" />
        <span class="eyebrow text-[0.62rem]">1-Year Anniversary</span>
      </span>
      <span class="text-xs text-muted">
        {formatDate(launchDate)} &rarr; {formatDate(anniversaryDate)}
      </span>
      <a
        href={`${href('')}#anniversary`}
        class="inline-flex items-center gap-1 text-xs font-semibold text-primary link-underline"
      >
        Explore the first year of Unstable SMP
        <ChevronRight class="h-3.5 w-3.5" />
      </a>
      <button
        type="button"
        onclick={dismiss}
        class="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:text-foreground sm:right-5"
        aria-label="Dismiss anniversary announcement"
      >
        <X class="h-3.5 w-3.5" />
      </button>
    </div>
  </aside>
{/if}
