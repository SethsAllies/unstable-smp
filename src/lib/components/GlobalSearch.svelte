<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { BookOpen, Calendar, Search, Users, X } from 'lucide-svelte';
  import { supabase } from '#lib/supabase.js';
  import { href } from '#lib/nav.js';

  const icons = {
    player: Users,
    event: Calendar,
    wiki: BookOpen
  } as const;

  interface SearchResult {
    type: 'player' | 'event' | 'wiki';
    title: string;
    subtitle: string;
    icon: typeof Users;
    action: () => void;
  }

  let dialog = $state<HTMLDialogElement>();
  let input = $state<HTMLInputElement>();
  let open = $state(false);
  let query = $state('');
  let loaded = false;
  let loading = $state(false);
  let loadError = $state<string | null>(null);

  let players = $state<{ display_name: string; username: string; role: string | null }[]>([]);
  let wikiArticles = $state<{ title: string; category: string; url: string }[]>([]);
  let eventNames = $state<{ name: string; type: string; status: string }[]>([]);

  async function loadIndex() {
    if (loaded || loading) return;
    loading = true;
    loadError = null;
    try {
      const [playersRes, wikiRes] = await Promise.all([
        supabase.from('players').select('display_name, username, role').order('display_name'),
        supabase.from('wiki_articles').select('title, category, url').order('title')
      ]);
      if (playersRes.error) throw playersRes.error;
      if (wikiRes.error) throw wikiRes.error;
      players = playersRes.data ?? [];
      wikiArticles = wikiRes.data ?? [];
      loaded = true;
    } catch (error) {
      loadError = error instanceof Error ? error.message : 'Search data is unavailable right now.';
    } finally {
      loading = false;
    }
  }

  function openSearch() {
    open = true;
    void loadIndex();
  }

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => input?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  });

  function close() {
    open = false;
    query = '';
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (open) close();
      else openSearch();
    }
  }

  onMount(() => {
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  });

  const results = $derived.by<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const playerResults: SearchResult[] = players
      .filter(
        (player) =>
          player.display_name.toLowerCase().includes(q) ||
          player.username.toLowerCase().includes(q) ||
          (player.role ?? '').toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map((player) => ({
        type: 'player',
        title: player.display_name,
        subtitle: `${player.role || 'Roster profile'} · @${player.username}`,
        icon: icons.player,
        action: () => void goto(href('players'))
      }));

    const eventResults: SearchResult[] = eventNames
      .filter((event) => event.name.toLowerCase().includes(q) || event.type.toLowerCase().includes(q))
      .slice(0, 4)
      .map((event) => ({
        type: 'event',
        title: event.name,
        subtitle: `${event.type} · ${event.status}`,
        icon: icons.event,
        action: () => void goto(href('events'))
      }));

    const wikiResults: SearchResult[] = wikiArticles
      .filter((article) => article.title.toLowerCase().includes(q) || article.category.toLowerCase().includes(q))
      .slice(0, 5)
      .map((article) => ({
        type: 'wiki',
        title: article.title,
        subtitle: article.category,
        icon: icons.wiki,
        action: () => window.open(article.url, '_blank', 'noopener,noreferrer')
      }));

    return [...playerResults, ...eventResults, ...wikiResults];
  });

  function select(result: SearchResult) {
    close();
    result.action();
  }
</script>

<button
  type="button"
  onclick={openSearch}
  class="flex h-9 items-center gap-2 rounded-xl border border-border/70 bg-surface-2/60 px-2.5 text-xs text-muted transition-colors hover:border-primary/40 hover:text-foreground sm:px-3"
  aria-label="Search players, events and wiki"
>
  <Search class="h-4 w-4" />
  <span class="hidden sm:inline">Search</span>
  <kbd class="hidden rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] md:inline">⌘K</kbd>
</button>

<dialog
  bind:this={dialog}
  onclose={close}
  onclick={(event) => {
    if (event.target === dialog) close();
  }}
  class="card-surface fixed inset-0 z-[110] m-auto hidden w-[calc(100vw-2rem)] max-w-lg bg-transparent p-0 backdrop:bg-background/80 backdrop:backdrop-blur-sm open:block"
  aria-label="Global search"
>
  <div class="card-surface overflow-hidden">
    <div class="flex items-center gap-2 border-b border-border/70 px-4">
      <Search class="h-4 w-4 shrink-0 text-muted" />
      <!-- svelte-ignore a11y_autofocus -->
      <input
        bind:this={input}
        bind:value={query}
        type="search"
        placeholder="Search players, events, wiki..."
        class="h-12 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted/70"
        aria-label="Search query"
      />
      {#if query}
        <button
          type="button"
          onclick={() => (query = '')}
          class="rounded-md p-1 text-muted hover:text-foreground"
          aria-label="Clear search"
        >
          <X class="h-4 w-4" />
        </button>
      {/if}
    </div>

    <div class="max-h-80 overflow-y-auto p-2">
      {#if loading}
        <div class="space-y-2 p-2">
          <div class="skeleton h-10"></div>
          <div class="skeleton h-10"></div>
        </div>
      {:else if loadError}
        <p role="alert" class="px-3 py-8 text-center text-sm text-destructive">{loadError}</p>
      {:else if query.trim() === ''}
        <p class="px-3 py-8 text-center text-sm text-muted">Type to search across players, events &amp; wiki</p>
      {:else if results.length === 0}
        <p class="px-3 py-8 text-center text-sm text-muted">No results for “{query}”</p>
      {:else}
        {#each results as result, index (`${result.type}-${index}`)}
          <button
            type="button"
            onclick={() => select(result)}
            class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface-2/70"
          >
            <result.icon class="h-4 w-4 shrink-0 text-primary" />
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-medium text-foreground">{result.title}</span>
              <span class="block truncate text-xs text-muted">{result.subtitle}</span>
            </span>
            <span class="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase text-muted">
              {result.type}
            </span>
          </button>
        {/each}
      {/if}
    </div>
  </div>
</dialog>
