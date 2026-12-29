<script lang="ts">
  import { ExternalLink, MessageCircle, Users } from 'lucide-svelte';
  import BrandGlyph from './BrandGlyph.svelte';
</script>

<a
  href="https://discord.gg/unstableevents"
  target="_blank"
  rel="noopener noreferrer"
  class="card-surface card-interactive card-hover group relative block overflow-hidden border-primary/25 p-6 md:p-8"
>
  <div aria-hidden="true" class="pixel-grid pointer-events-none absolute inset-0 opacity-30"></div>
  <div class="relative flex flex-col items-center gap-6 md:flex-row">
    <div class="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#5865F2] text-white transition-transform group-hover:scale-105">
      <BrandGlyph name="discord" class="h-11 w-11" />
    </div>

    <div class="flex-1 text-center md:text-left">
      <h3 class="font-mojangles text-lg text-foreground md:text-xl">JOIN THE COMMUNITY</h3>
      <p class="mt-2 text-sm leading-6 text-muted">
        Connect with fans, get event updates, and discuss the latest SMP drama.
      </p>
      <div class="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-muted md:justify-start">
        <span class="inline-flex items-center gap-1.5"><Users class="h-4 w-4 text-primary" /> Fan community</span>
        <span class="inline-flex items-center gap-1.5"><MessageCircle class="h-4 w-4 text-accent" /> Events &amp; announcements</span>
      </div>
    </div>

    <span
      class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all group-hover:brightness-110"
    >
      JOIN NOW <ExternalLink class="h-4 w-4" />
    </span>
  </div>
</a>
