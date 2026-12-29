<script lang="ts">
  import { BookOpen, Calendar, ChevronRight, Clock, ExternalLink, Loader2, Scroll, Search, Users } from 'lucide-svelte';
  import Modal from './ui/Modal.svelte';
  import WikiRefreshControl from './WikiRefreshControl.svelte';
  import { formatDate } from '#lib/format.js';
  import type { WikiArticleRow } from '#lib/types.js';

  let {
    articles,
    error = null
  }: { articles: Pick<WikiArticleRow, 'id' | 'title' | 'summary' | 'category' | 'url' | 'thumbnail' | 'last_updated'>[]; error?: string | null } =
    $props();

  let searchQuery = $state('');
  let selectedCategory = $state<string | null>(null);
  let selectedArticle = $state<(typeof articles)[number] | null>(null);
  let articleOpen = $state(false);

  function openArticle(article: (typeof articles)[number]) {
    selectedArticle = article;
    articleOpen = true;
  }

  function closeArticle() {
    articleOpen = false;
    selectedArticle = null;
  }

  const categories = ['Episode', 'Character', 'Event', 'Lore'];

  const categoryIcons: Record<string, typeof Calendar> = {
    Episode: Calendar,
    Character: Users,
    Event: Scroll,
    Lore: BookOpen
  };

  const categoryStyles: Record<string, string> = {
    Episode: 'bg-primary/15 text-primary',
    Character: 'bg-accent/15 text-accent',
    Event: 'bg-tier-diamond/15 text-tier-diamond',
    Lore: 'bg-secondary/15 text-accent'
  };

  const filtered = $derived(
    articles.filter((article) => {
      const term = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !term ||
        article.title.toLowerCase().includes(term) ||
        article.summary.toLowerCase().includes(term);
      const matchesCategory = !selectedCategory || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
  );

  const filteredWithIcons = $derived(
    filtered.map((article) => ({ ...article, icon: categoryIcons[article.category] ?? BookOpen }))
  );

  const quickLinks = [
    { title: 'Characters', url: 'https://unstable-universe-mc.fandom.com/wiki/Category:Characters', icon: Users },
    { title: 'Episodes', url: 'https://unstable-universe-mc.fandom.com/wiki/Category:Episodes', icon: Calendar },
    { title: 'Events', url: 'https://unstable-universe-mc.fandom.com/wiki/Category:Events', icon: Scroll },
    { title: 'All Members', url: 'https://unstable-universe-mc.fandom.com/wiki/All_Members', icon: BookOpen }
  ];

  const detailIcon = $derived(selectedArticle ? (categoryIcons[selectedArticle.category] ?? BookOpen) : BookOpen);
</script>

<section aria-labelledby="wiki-title" class="space-y-6">
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h3 id="wiki-title" class="flex items-center gap-3 font-mojangles text-2xl text-foreground">
        <BookOpen class="h-6 w-6 text-primary" /> UNSTABLE WIKI
      </h3>
      <p class="mt-2 text-sm text-muted">Explore the complete Unstable Universe lore and history</p>
    </div>
    <a
      href="https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe_Wiki"
      target="_blank"
      rel="noopener noreferrer"
      class="card-surface card-interactive hidden items-center gap-2 px-4 py-2 text-sm text-primary sm:inline-flex"
    >
      Visit Full Wiki <ExternalLink class="h-4 w-4" />
    </a>
  </div>

  <WikiRefreshControl />

  {#if error}
    <p role="alert" class="card-surface border-destructive/30 p-4 text-sm text-destructive">
      Could not load wiki articles: {error}
    </p>
  {:else}
    <div class="card-surface p-4">
      <div class="flex flex-col gap-4 md:flex-row md:items-center">
        <div class="relative flex-1">
          <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            placeholder="Search wiki articles..."
            bind:value={searchQuery}
            class="field pl-10"
            aria-label="Search wiki articles"
          />
        </div>
        <div class="flex flex-wrap gap-2">
          {#each categories as category (category)}
            <button
              type="button"
              aria-pressed={selectedCategory === category}
              onclick={() => (selectedCategory = selectedCategory === category ? null : category)}
              class="rounded-lg px-3 py-2 text-sm font-medium transition-all {selectedCategory === category
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-2/60 text-muted hover:bg-surface-2 hover:text-foreground'}"
            >
              {category}
            </button>
          {/each}
        </div>
      </div>
    </div>

    {#if filteredWithIcons.length > 0}
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {#each filteredWithIcons as article (article.id)}
          <button
            type="button"
            onclick={() => openArticle(article)}
            class="card-surface card-interactive card-hover group overflow-hidden p-4 text-left"
          >
            {#if article.thumbnail}
              <div class="mb-4 aspect-video overflow-hidden rounded-xl">
                <img
                  src={article.thumbnail}
                  alt=""
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            {/if}
            <div class="flex items-start gap-3">
              <span class="rounded-lg p-2 {categoryStyles[article.category] ?? 'bg-surface-2 text-muted'}">
                <article.icon class="h-4 w-4" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="line-clamp-2 block font-semibold text-foreground transition-colors group-hover:text-primary">
                  {article.title}
                </span>
                <span class="mt-1 line-clamp-4 block text-sm leading-5 text-muted">{article.summary}</span>
                <span class="mt-2 flex items-center gap-1.5 text-xs text-muted">
                  <Clock class="h-3 w-3" /> {formatDate(article.last_updated)}
                </span>
              </span>
              <ChevronRight class="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-primary" />
            </div>
          </button>
        {/each}
      </div>
    {:else}
      <div class="card-surface p-10 text-center">
        <BookOpen class="mx-auto mb-3 h-10 w-10 text-muted/50" />
        <p class="text-sm text-muted">No articles found matching your search.</p>
      </div>
    {/if}
  {/if}

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {#each quickLinks as link (link.title)}
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        class="card-surface card-interactive card-hover group flex items-center gap-3 p-4"
      >
        <span class="rounded-lg bg-primary/15 p-2 text-primary">
          <link.icon class="h-5 w-5" />
        </span>
        <span class="font-medium text-foreground transition-colors group-hover:text-primary">{link.title}</span>
        <ExternalLink class="ml-auto h-4 w-4 text-muted" />
      </a>
    {/each}
  </div>
</section>

{#if selectedArticle}
  <Modal bind:open={articleOpen} onclose={closeArticle} title={selectedArticle.title} size="lg">
    {#if selectedArticle.thumbnail}
      <div class="mb-5 aspect-video overflow-hidden rounded-xl">
        <img src={selectedArticle.thumbnail} alt={selectedArticle.title} class="h-full w-full object-cover" />
      </div>
    {/if}
    <span class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm {categoryStyles[selectedArticle.category] ?? 'bg-surface-2 text-muted'}">
      <detailIcon class="h-4 w-4"></detailIcon>
      {selectedArticle.category}
    </span>
    <p class="mt-4 whitespace-pre-line text-sm leading-7 text-muted">{selectedArticle.summary}</p>
    <p class="mt-4 flex items-center gap-2 text-sm text-muted">
      <Clock class="h-4 w-4" /> Updated {formatDate(selectedArticle.last_updated)}
    </p>
    <a
      href={selectedArticle.url}
      target="_blank"
      rel="noopener noreferrer"
      class="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
    >
      Read Full Article on Wiki <ExternalLink class="h-4 w-4" />
    </a>
  </Modal>
{/if}
