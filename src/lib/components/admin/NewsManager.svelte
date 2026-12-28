<script lang="ts">
  import { onMount } from 'svelte';
  import { Loader2, Pencil, Plus, Trash2 } from 'lucide-svelte';
  import Modal from '../ui/Modal.svelte';
  import Switch from '../ui/Switch.svelte';
  import { supabase } from '#lib/supabase.js';
  import { toast } from '#lib/toast.svelte.js';
  import { formatDate } from '#lib/format.js';
  import type { NewsArticleRow } from '#lib/types.js';

  let articles = $state<NewsArticleRow[]>([]);
  let loading = $state(true);
  let dialogOpen = $state(false);
  let editing = $state<NewsArticleRow | null>(null);
  let saving = $state(false);
  let form = $state({
    title: '',
    content: '',
    summary: '',
    category: 'announcement',
    thumbnail_url: '',
    is_published: true
  });

  async function load() {
    loading = true;
    const { data, error } = await supabase
      .from('news_articles')
      .select('*')
      .order('published_at', { ascending: false });
    if (error) toast.error('Could not load news', error.message);
    articles = data ?? [];
    loading = false;
  }

  onMount(load);

  function openNew() {
    editing = null;
    form = { title: '', content: '', summary: '', category: 'announcement', thumbnail_url: '', is_published: true };
    dialogOpen = true;
  }

  function openEdit(article: NewsArticleRow) {
    editing = article;
    form = {
      title: article.title,
      content: article.content,
      summary: article.summary ?? '',
      category: article.category,
      thumbnail_url: article.thumbnail_url ?? '',
      is_published: article.is_published
    };
    dialogOpen = true;
  }

  async function save() {
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and content are required');
      return;
    }
    saving = true;
    const payload = {
      title: form.title.trim(),
      content: form.content.trim(),
      summary: form.summary.trim() || null,
      category: form.category,
      thumbnail_url: form.thumbnail_url.trim() || null,
      is_published: form.is_published
    };
    const { error } = editing
      ? await supabase.from('news_articles').update(payload).eq('id', editing.id)
      : await supabase.from('news_articles').insert(payload);
    saving = false;
    if (error) {
      toast.error('Could not save news article', error.message);
      return;
    }
    toast.success('News article saved');
    dialogOpen = false;
    await load();
  }

  async function remove(article: NewsArticleRow) {
    if (!window.confirm(`Delete “${article.title}”?`)) return;
    const { error } = await supabase.from('news_articles').delete().eq('id', article.id);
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
    <h2 class="font-mojangles text-lg text-foreground">News articles</h2>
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
            <th class="px-4 py-3 font-medium">Published</th>
            <th class="px-4 py-3 font-medium">Status</th>
            <th class="w-24 px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {#each articles as article (article.id)}
            <tr class="border-b border-border/40 last:border-0">
              <td class="px-4 py-3 font-medium text-foreground">{article.title}</td>
              <td class="px-4 py-3 text-muted">{article.category}</td>
              <td class="px-4 py-3 text-muted">{formatDate(article.published_at)}</td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2 py-0.5 text-xs font-bold {article.is_published
                  ? 'bg-primary/15 text-primary'
                  : 'bg-surface-2 text-muted'}">{article.is_published ? 'Published' : 'Draft'}</span>
              </td>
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
            <tr><td colspan="5" class="px-4 py-10 text-center text-muted">No news articles yet</td></tr>
          {/if}
        </tbody>
      </table>
    </div>
  {/if}
</div>

<Modal bind:open={dialogOpen} title={editing ? 'Edit news article' : 'New news article'} size="lg">
  <div class="space-y-4">
    <div>
      <label for="news-title" class="mb-1.5 block text-xs font-medium text-muted">Title</label>
      <input id="news-title" class="field" bind:value={form.title} />
    </div>
    <div>
      <label for="news-summary" class="mb-1.5 block text-xs font-medium text-muted">Summary (optional)</label>
      <textarea id="news-summary" class="field min-h-20" bind:value={form.summary}></textarea>
    </div>
    <div>
      <label for="news-content" class="mb-1.5 block text-xs font-medium text-muted">Content</label>
      <textarea id="news-content" class="field min-h-36" bind:value={form.content}></textarea>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label for="news-category" class="mb-1.5 block text-xs font-medium text-muted">Category</label>
        <select id="news-category" class="field" bind:value={form.category}>
          <option value="announcement">Announcement</option>
          <option value="recap">Recap</option>
          <option value="update">Update</option>
          <option value="community">Community</option>
        </select>
      </div>
      <div>
        <label for="news-thumbnail" class="mb-1.5 block text-xs font-medium text-muted">Thumbnail URL (optional)</label>
        <input id="news-thumbnail" class="field" bind:value={form.thumbnail_url} />
      </div>
    </div>
    <div class="flex items-center gap-3">
      <Switch bind:checked={form.is_published} ariaLabel="Published" />
      <span class="text-sm text-foreground">Published</span>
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
