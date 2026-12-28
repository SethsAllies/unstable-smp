<script lang="ts">
  import { Sparkles } from 'lucide-svelte';
  import { href } from '#lib/nav.js';

  const wikiHref = `${href('')}#wiki`;
</script>

<footer class="border-t border-border/70 bg-surface/40">
  <div class="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
    <div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div>
        <a href={href('')} class="font-mojangles text-2xl text-foreground">
          UNSTABLE <span class="text-primary">SMP</span>
        </a>
        <p class="mt-3 max-w-md text-sm leading-6 text-muted">
          A community dashboard for the stories, creators, players, and events of Unstable SMP — now in its
          one-year anniversary edition.
        </p>
      </div>
      <nav aria-label="Footer" class="flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
        <a href={href('players')} class="transition-colors hover:text-primary">Players</a>
        <a href={href('creators')} class="transition-colors hover:text-primary">Creators</a>
        <a href={href('events')} class="transition-colors hover:text-primary">Events</a>
        <a href={wikiHref} class="transition-colors hover:text-primary">Wiki</a>
        <a
          href="https://discord.gg/unstableevents"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-primary">Discord</a
        >
      </nav>
    </div>
    <div
      class="mt-8 flex flex-col gap-2 border-t border-border/50 pt-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between"
    >
      <span>UNSTABLE SMP DASHBOARD · ANNIVERSARY EDITION</span>
      <span class="inline-flex items-center gap-2">
        <Sparkles class="h-3 w-3 text-primary" />
        Data sourced from YouTube, Fandom, and the community · Fan-made project
      </span>
    </div>
  </div>
</footer>
