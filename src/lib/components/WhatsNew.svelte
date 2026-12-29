<script lang="ts">
  import { Sparkles } from 'lucide-svelte';
  import { formatShortDate } from '#lib/format.js';
  import type { ChangelogRow } from '#lib/types.js';

  let { entries }: { entries: Pick<ChangelogRow, 'id' | 'title' | 'description' | 'tag' | 'published_at'>[] } = $props();

  const tagStyles: Record<string, string> = {
    feature: 'bg-primary/15 text-primary',
    fix: 'bg-destructive/15 text-destructive',
    update: 'bg-accent/15 text-accent',
    content: 'bg-tier-diamond/15 text-tier-diamond'
  };
</script>

{#if entries.length > 0}
  <div>
    <h3 class="mb-4 flex items-center gap-2 font-mojangles text-lg text-foreground">
      <Sparkles class="h-5 w-5 text-primary" /> WHAT&apos;S NEW
    </h3>
    <div class="space-y-3">
      {#each entries as item (item.id)}
        <article class="card-surface card-interactive flex items-start gap-4 p-4">
          <time class="min-w-[3.2rem] shrink-0 pt-0.5 font-mono text-xs text-muted" datetime={item.published_at}>
            {formatShortDate(item.published_at)}
          </time>
          <div class="min-w-0 flex-1">
            <div class="mb-1 flex flex-wrap items-center gap-2">
              <h4 class="text-sm font-semibold text-foreground">{item.title}</h4>
              <span class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase {tagStyles[item.tag] ?? 'bg-surface-2 text-muted'}">
                {item.tag}
              </span>
            </div>
            <p class="text-xs leading-5 text-muted">{item.description}</p>
          </div>
        </article>
      {/each}
    </div>
  </div>
{/if}
