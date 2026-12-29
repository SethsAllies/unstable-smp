<script lang="ts">
  import { Newspaper } from 'lucide-svelte';
  import { formatDate } from '#lib/format.js';
  import type { NewsArticleRow } from '#lib/types.js';

  let {
    articles,
    error = null
  }: { articles: Pick<NewsArticleRow, 'id' | 'title' | 'content' | 'summary' | 'category' | 'thumbnail_url' | 'published_at'>[]; error?: string | null } =
    $props();

  let expanded = $state<string | null>(null);

  const rows = $derived(articles.map((article) => ({ ...article, isOpen: expanded === article.id })));

  const categoryStyles: Record<string, string> = {
    announcement: 'bg-primary/15 text-primary',
    recap: 'bg-accent/15 text-accent',
    update: 'bg-tier-diamond/15 text-tier-diamond',
    community: 'bg-destructive/15 text-destructive'
  };
</script>

{#if error}
  <p role="alert" class="card-surface border-destructive/30 p-5 text-sm text-destructive">
    News could not be loaded: {error}
  </p>
{:else if articles.length > 0}
  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {#each rows as article (article.id)}
      <article class="card-surface card-interactive card-hover flex flex-col overflow-hidden">
        {#if article.thumbnail_url}
          <div class="aspect-video overflow-hidden">
            <img
              src={article.thumbnail_url}
              alt={article.title}
              class="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        {/if}
        <div class="flex flex-1 flex-col p-4">
          <div class="mb-2 flex items-center justify-between gap-2">
            <span class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase {categoryStyles[article.category] ?? 'bg-surface-2 text-muted'}">
              {article.category}
            </span>
            <span class="text-[10px] text-muted">{formatDate(article.published_at)}</span>
          </div>
          <h3 class="text-sm font-bold leading-snug text-foreground">{article.title}</h3>
          <p class="mt-1 flex-1 whitespace-pre-line text-xs leading-5 text-muted">
            {article.isOpen ? article.content : article.summary || `${article.content.slice(0, 140)}…`}
          </p>
          <button
            type="button"
            onclick={() => (expanded = article.isOpen ? null : article.id)}
            aria-expanded={article.isOpen}
            class="mt-2 self-start text-xs text-primary link-underline"
          >
            {article.isOpen ? 'Show less' : 'Read more'}
          </button>
        </div>
      </article>
    {/each}
  </div>
{:else}
  <div class="card-surface flex items-center gap-3 p-6 text-sm text-muted">
    <Newspaper class="h-5 w-5 text-primary" />
    No news updates have been published yet.
  </div>
{/if}
