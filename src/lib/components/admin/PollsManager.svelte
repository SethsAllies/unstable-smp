<script lang="ts">
  import { onMount } from 'svelte';
  import { Loader2, Plus, Trash2, X } from 'lucide-svelte';
  import Modal from '../ui/Modal.svelte';
  import Switch from '../ui/Switch.svelte';
  import { supabase } from '#lib/supabase.js';
  import { toast } from '#lib/toast.svelte.js';
  import { formatDate } from '#lib/format.js';
  import type { PollOptionRow, PollRow } from '#lib/types.js';

  let polls = $state<PollRow[]>([]);
  let options = $state<PollOptionRow[]>([]);
  let voteCounts = $state<Record<string, number>>({});
  let loading = $state(true);
  let dialogOpen = $state(false);
  let saving = $state(false);
  let form = $state<{ question: string; description: string; poll_type: string; options: string[] }>({
    question: '',
    description: '',
    poll_type: 'prediction',
    options: ['', '']
  });

  async function load() {
    loading = true;
    const [pollsRes, optionsRes, votesRes] = await Promise.all([
      supabase.from('polls').select('*').order('created_at', { ascending: false }),
      supabase.from('poll_options').select('*').order('sort_order', { ascending: true }),
      supabase.from('poll_votes').select('option_id').limit(5000)
    ]);
    if (pollsRes.error) toast.error('Could not load polls', pollsRes.error.message);
    polls = pollsRes.data ?? [];
    options = optionsRes.data ?? [];
    const counts: Record<string, number> = {};
    for (const vote of votesRes.data ?? []) counts[vote.option_id] = (counts[vote.option_id] ?? 0) + 1;
    voteCounts = counts;
    loading = false;
  }

  onMount(load);

  const pollViews = $derived(
    polls.map((poll) => ({
      ...poll,
      options: options.filter((option) => option.poll_id === poll.id)
    }))
  );

  function openNew() {
    form = { question: '', description: '', poll_type: 'prediction', options: ['', ''] };
    dialogOpen = true;
  }

  function setOption(index: number, value: string) {
    form.options = form.options.map((option, i) => (i === index ? value : option));
  }

  function addOption() {
    if (form.options.length < 10) form.options = [...form.options, ''];
  }

  function removeOption(index: number) {
    if (form.options.length > 2) form.options = form.options.filter((_, i) => i !== index);
  }

  async function save() {
    const validOptions = form.options.map((option) => option.trim()).filter(Boolean);
    if (!form.question.trim()) {
      toast.error('A poll question is required');
      return;
    }
    if (validOptions.length < 2) {
      toast.error('At least 2 options are required');
      return;
    }
    saving = true;
    const { data: poll, error } = await supabase
      .from('polls')
      .insert({
        question: form.question.trim(),
        description: form.description.trim() || null,
        poll_type: form.poll_type
      })
      .select()
      .single();
    if (error || !poll) {
      saving = false;
      toast.error('Could not create poll', error?.message ?? 'Unknown error');
      return;
    }
    const { error: optionError } = await supabase
      .from('poll_options')
      .insert(validOptions.map((label, index) => ({ poll_id: poll.id, label, sort_order: index })));
    saving = false;
    if (optionError) {
      toast.error('Poll created, but options failed', optionError.message);
    } else {
      toast.success('Poll created');
    }
    dialogOpen = false;
    await load();
  }

  async function remove(poll: PollRow) {
    if (!window.confirm(`Delete the poll “${poll.question}”?`)) return;
    const { error } = await supabase.from('polls').delete().eq('id', poll.id);
    if (error) {
      toast.error('Could not delete poll', error.message);
      return;
    }
    toast.success('Poll deleted');
    await load();
  }

  async function toggleActive(poll: PollRow) {
    const { error } = await supabase.from('polls').update({ is_active: !poll.is_active }).eq('id', poll.id);
    if (error) toast.error('Could not update poll', error.message);
    await load();
  }
</script>

<div>
  <div class="mb-4 flex flex-wrap items-center justify-between gap-4">
    <h2 class="font-mojangles text-lg text-foreground">Community polls</h2>
    <button
      type="button"
      onclick={openNew}
      class="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-all hover:brightness-110"
    >
      <Plus class="h-4 w-4" /> Create Poll
    </button>
  </div>

  {#if loading}
    <div class="flex justify-center py-12"><Loader2 class="h-6 w-6 animate-spin text-muted" /></div>
  {:else}
    <div class="space-y-4">
      {#each pollViews as poll (poll.id)}
        <article class="card-surface p-5">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase text-accent">
                  {poll.poll_type.replace('_', ' ')}
                </span>
                <span class="text-xs text-muted">{formatDate(poll.created_at)}</span>
              </div>
              <h3 class="mt-2 font-semibold text-foreground">{poll.question}</h3>
              {#if poll.description}
                <p class="mt-1 text-sm text-muted">{poll.description}</p>
              {/if}
            </div>
            <div class="flex items-center gap-3">
              <div class="flex items-center gap-2">
                <span class="text-xs text-muted">Active</span>
                <Switch
                  checked={poll.is_active}
                  ariaLabel={`Toggle ${poll.question}`}
                  onchange={() => toggleActive(poll)}
                />
              </div>
              <button
                type="button"
                onclick={() => remove(poll)}
                class="rounded-lg p-2 text-muted hover:bg-destructive/15 hover:text-destructive"
                aria-label={`Delete ${poll.question}`}
              >
                <Trash2 class="h-4 w-4" />
              </button>
            </div>
          </div>

          <ul class="mt-3 grid gap-2 sm:grid-cols-2">
            {#each poll.options as option (option.id)}
              <li class="flex items-center justify-between rounded-lg bg-surface-2/50 px-3 py-2 text-sm text-foreground">
                <span>{option.label}</span>
                <span class="text-xs text-muted">{voteCounts[option.id] ?? 0} votes</span>
              </li>
            {/each}
          </ul>
        </article>
      {/each}
      {#if polls.length === 0}
        <p class="card-surface p-10 text-center text-sm text-muted">No polls yet</p>
      {/if}
    </div>
  {/if}
</div>

<Modal bind:open={dialogOpen} title="New poll" size="md">
  <div class="space-y-4">
    <div>
      <label for="poll-question" class="mb-1.5 block text-xs font-medium text-muted">Question</label>
      <input id="poll-question" class="field" placeholder="Who will win the next tournament?" bind:value={form.question} />
    </div>
    <div>
      <label for="poll-description" class="mb-1.5 block text-xs font-medium text-muted">Description (optional)</label>
      <textarea id="poll-description" class="field min-h-20" bind:value={form.description}></textarea>
    </div>
    <div>
      <label for="poll-type" class="mb-1.5 block text-xs font-medium text-muted">Type</label>
      <select id="poll-type" class="field" bind:value={form.poll_type}>
        <option value="prediction">Prediction</option>
        <option value="favorite_player">Favorite player</option>
        <option value="event">Event</option>
        <option value="general">General</option>
      </select>
    </div>
    <fieldset>
      <legend class="mb-1.5 text-xs font-medium text-muted">Options (at least 2)</legend>
      <div class="space-y-2">
        {#each form.options as _, index (index)}
          <div class="flex gap-2">
            <input
              class="field"
              placeholder={`Option ${index + 1}`}
              value={form.options[index]}
              oninput={(event) => setOption(index, event.currentTarget.value)}
              aria-label={`Option ${index + 1}`}
            />
            <button
              type="button"
              onclick={() => removeOption(index)}
              disabled={form.options.length <= 2}
              class="shrink-0 rounded-lg p-2 text-muted hover:bg-destructive/15 hover:text-destructive disabled:opacity-30"
              aria-label={`Remove option ${index + 1}`}
            >
              <X class="h-4 w-4" />
            </button>
          </div>
        {/each}
      </div>
      {#if form.options.length < 10}
        <button type="button" onclick={addOption} class="mt-2 text-xs text-primary link-underline">+ Add option</button>
      {/if}
    </fieldset>
    <button
      type="button"
      onclick={save}
      disabled={saving}
      class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
    >
      {#if saving}<Loader2 class="h-4 w-4 animate-spin" />{/if}
      Create poll
    </button>
  </div>
</Modal>
