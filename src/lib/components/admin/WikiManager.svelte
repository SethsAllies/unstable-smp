<script lang="ts">
  import { onMount } from 'svelte';
  import { Loader2, Pencil, Plus, Trash2 } from 'lucide-svelte';
  import Modal from '../ui/Modal.svelte';
  import { supabase } from '#lib/supabase.js';
  import { toast } from '#lib/toast.svelte.js';
  import { formatDate } from '#lib/format.js';
  import type { WikiArticleRow } from '#lib/types.js';

  let articles = $state<WikiArticleRow[]>([]);
  let loading = $state(true);
  let dialogOpen = $state(false);
  let editing = $state<WikiArticleRow | null>(null);
  let saving = $state(false);
  let form = $state({ title: '', summary: '', category: 'Episode', url: '', thumbnail: '' });

  async function load() {
    loading = true;
    const { data, error } = await supabase
      .from('wiki_articles')
      .select('*')
      .order('last_updated', { ascending: false });
    if (error) toast.error('Could not load wiki articles', error.message);
    articles = data ?? [];
    loading = false;
  }

  onMount(load);

  function openNew() {
    editing = null;
    form = { title: '', summary: '', category: 'Episode', url: '', thumbnail: '' };
    dialogOpen = true;
  }

  function openEdit(article: WikiArticleRow) {
    editing = article;
    form = {
      title: article.title,
      summary: article.summary,
      category: article.category,
      url: article.url,
      thumbnail: article.thumbnail ?? ''
    };
    dialogOpen = true;
  }

  async function save() {
    if (!form.title.trim() || !form.summary.trim() || !form.url.trim()) {
      toast.error('Title, summary and URL are required');
      return;
    }
    saving = true;
    const payload = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      category: form.category,
      url: form.url.trim(),
      thumbnail: form.thumbnail.trim() || null
    };
    const { error } = editing
      ? await supabase.from('wiki_articles').update(payload).eq('id', editing.id)
      : await supabase.from('wiki_articles').insert(payload);
    saving = false;
    if (error) {
      toast.error('Could not save wiki article', error.message);
      return;
    }
    toast.success('Wiki article saved');
    dialogOpen = false;
    await load();
  }

  async function remove(article: WikiArticleRow) {
    if (!window.confirm(`Delete “${article.title}”?`)) return;
    const { error } = await supabase.from('wiki_articles').delete().eq('id', article.id);
    if (error) {
      toast.error('Could not delete article', error.message);
      return;
    }
    toast.success('Article deleted');
    await load();
  }
</script>

<div>
  <div class="mb-4 flex flex-wrap items-center justify-between gap-4">
    <h2 class="font-mojangles text-lg text-foreground">Wiki articles</h2>
    <button
      type="button"
      onclick={openNew}
      class="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-all hover:brightness-110"
    >
      <Plus class="h-4 w-4" /> Add Article
    </button>
  </div>

  {#if loading}
    <div class="flex justify-center py-12"><Loader2 class="h-6 w-6 animate-spin text-muted" /></div>
  {:else}
    <div class="card-surface overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-border/70 text-left text-[11px] uppercase tracking-wider text-muted">
            <th class="px-4 py-3 font-medium">Title</th>
            <th class="px-4 py-3 font-medium">Category</th>
            <th class="px-4 py-3 font-medium">Updated</th>
            <th class="w-24 px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {#each articles as article (article.id)}
            <tr class="border-b border-border/40 last:border-0">
              <td class="px-4 py-3 font-medium text-foreground">{article.title}</td>
              <td class="px-4 py-3">
                <span class="rounded-full bg-tier-diamond/15 px-2 py-0.5 text-xs font-bold text-tier-diamond">{article.category}</span>
              </td>
              <td class="px-4 py-3 text-muted">{formatDate(article.last_updated)}</td>
              <td class="px-4 py-3">
                <div class="flex gap-1">
                  <button
                    type="button"
                    onclick={() => openEdit(article)}
                    class="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
                    aria-label={`Edit ${article.title}`}
                  >
                    <Pencil class="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onclick={() => remove(article)}
                    class="rounded-lg p-1.5 text-muted hover:bg-destructive/15 hover:text-destructive"
                    aria-label={`Delete ${article.title}`}
                  >
                    <Trash2 class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          {/each}
          {#if articles.length === 0}
            <tr><td colspan="4" class="px-4 py-10 text-center text-muted">No wiki articles yet</td></tr>
          {/if}
        </tbody>
      </table>
    </div>
  {/if}
</div>

<Modal bind:open={dialogOpen} title={editing ? 'Edit wiki article' : 'New wiki article'} size="md">
  <div class="space-y-4">
    <div>
      <label for="wk-title" class="mb-1.5 block text-xs font-medium text-muted">Title</label>
      <input id="wk-title" class="field" bind:value={form.title} />
    </div>
    <div>
      <label for="wk-summary" class="mb-1.5 block text-xs font-medium text-muted">Summary</label>
      <textarea id="wk-summary" class="field min-h-28" bind:value={form.summary}></textarea>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label for="wk-category" class="mb-1.5 block text-xs font-medium text-muted">Category</label>
        <select id="wk-category" class="field" bind:value={form.category}>
          <option value="Episode">Episode</option>
          <option value="Character">Character</option>
          <option value="Event">Event</option>
          <option value="Lore">Lore</option>
        </select>
      </div>
      <div>
        <label for="wk-thumbnail" class="mb-1.5 block text-xs font-medium text-muted">Thumbnail URL (optional)</label>
        <input id="wk-thumbnail" class="field" bind:value={form.thumbnail} />
      </div>
    </div>
    <div>
      <label for="wk-url" class="mb-1.5 block text-xs font-medium text-muted">URL</label>
      <input id="wk-url" class="field" bind:value={form.url} />
    </div>
    <button
      type="button"
      onclick={save}
      disabled={saving}
      class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
    >
      {#if saving}<Loader2 class="h-4 w-4 animate-spin" />{/if}
      Save
    </button>
  </div>
</Modal>
