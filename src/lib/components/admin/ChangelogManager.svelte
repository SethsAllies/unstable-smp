<script lang="ts">
  import { onMount } from 'svelte';
  import { Loader2, Pencil, Plus, Trash2 } from 'lucide-svelte';
  import Modal from '../ui/Modal.svelte';
  import { supabase } from '#lib/supabase.js';
  import { toast } from '#lib/toast.svelte.js';
  import { formatDate } from '#lib/format.js';
  import type { ChangelogRow } from '#lib/types.js';

  let entries = $state<ChangelogRow[]>([]);
  let loading = $state(true);
  let dialogOpen = $state(false);
  let editing = $state<ChangelogRow | null>(null);
  let saving = $state(false);
  let form = $state({ title: '', description: '', tag: 'update' });

  const tagStyles: Record<string, string> = {
    feature: 'bg-primary/15 text-primary',
    fix: 'bg-destructive/15 text-destructive',
    update: 'bg-accent/15 text-accent',
    content: 'bg-tier-diamond/15 text-tier-diamond'
  };

  async function load() {
    loading = true;
    const { data, error } = await supabase
      .from('changelog_entries')
      .select('*')
      .order('published_at', { ascending: false });
    if (error) toast.error('Could not load changelog', error.message);
    entries = data ?? [];
    loading = false;
  }

  onMount(load);

  function openNew() {
    editing = null;
    form = { title: '', description: '', tag: 'update' };
    dialogOpen = true;
  }

  function openEdit(entry: ChangelogRow) {
    editing = entry;
    form = { title: entry.title, description: entry.description, tag: entry.tag };
    dialogOpen = true;
  }

  async function save() {
    if (!form.title.trim() || !form.description.trim()) {
      toast.error('Title and description are required');
      return;
    }
    saving = true;
    const payload = { title: form.title.trim(), description: form.description.trim(), tag: form.tag };
    const { error } = editing
      ? await supabase.from('changelog_entries').update(payload).eq('id', editing.id)
      : await supabase.from('changelog_entries').insert(payload);
    saving = false;
    if (error) {
      toast.error('Could not save changelog entry', error.message);
      return;
    }
    toast.success('Changelog saved');
    dialogOpen = false;
    await load();
  }

  async function remove(entry: ChangelogRow) {
    if (!window.confirm(`Delete “${entry.title}”?`)) return;
    const { error } = await supabase.from('changelog_entries').delete().eq('id', entry.id);
    if (error) {
      toast.error('Could not delete entry', error.message);
      return;
    }
    toast.success('Entry deleted');
    await load();
  }
</script>

<div>
  <div class="mb-4 flex flex-wrap items-center justify-between gap-4">
    <h2 class="font-mojangles text-lg text-foreground">Changelog entries</h2>
    <button
      type="button"
      onclick={openNew}
      class="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-all hover:brightness-110"
    >
      <Plus class="h-4 w-4" /> Add Entry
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
            <th class="px-4 py-3 font-medium">Tag</th>
            <th class="px-4 py-3 font-medium">Date</th>
            <th class="w-24 px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {#each entries as entry (entry.id)}
            <tr class="border-b border-border/40 last:border-0">
              <td class="px-4 py-3 font-medium text-foreground">{entry.title}</td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2 py-0.5 text-xs font-bold {tagStyles[entry.tag] ?? 'bg-surface-2 text-muted'}">
                  {entry.tag}
                </span>
              </td>
              <td class="px-4 py-3 text-muted">{formatDate(entry.published_at)}</td>
              <td class="px-4 py-3">
                <div class="flex gap-1">
                  <button
                    type="button"
                    onclick={() => openEdit(entry)}
                    class="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
                    aria-label={`Edit ${entry.title}`}
                  >
                    <Pencil class="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onclick={() => remove(entry)}
                    class="rounded-lg p-1.5 text-muted hover:bg-destructive/15 hover:text-destructive"
                    aria-label={`Delete ${entry.title}`}
                  >
                    <Trash2 class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          {/each}
          {#if entries.length === 0}
            <tr><td colspan="4" class="px-4 py-10 text-center text-muted">No changelog entries yet</td></tr>
          {/if}
        </tbody>
      </table>
    </div>
  {/if}
</div>

<Modal bind:open={dialogOpen} title={editing ? 'Edit changelog entry' : 'New changelog entry'} size="sm">
  <div class="space-y-4">
    <div>
      <label for="cl-title" class="mb-1.5 block text-xs font-medium text-muted">Title</label>
      <input id="cl-title" class="field" bind:value={form.title} />
    </div>
    <div>
      <label for="cl-description" class="mb-1.5 block text-xs font-medium text-muted">Description</label>
      <textarea id="cl-description" class="field min-h-24" bind:value={form.description}></textarea>
    </div>
    <div>
      <label for="cl-tag" class="mb-1.5 block text-xs font-medium text-muted">Tag</label>
      <select id="cl-tag" class="field" bind:value={form.tag}>
        <option value="feature">Feature</option>
        <option value="fix">Fix</option>
        <option value="update">Update</option>
        <option value="content">Content</option>
      </select>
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
