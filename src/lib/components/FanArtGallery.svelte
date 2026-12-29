<script lang="ts">
  import { refreshAll } from '$app/navigation';
  import { Heart, ImagePlus, Loader2, Trash2, Upload } from 'lucide-svelte';
  import Modal from './ui/Modal.svelte';
  import { auth } from '#lib/auth.svelte.js';
  import { supabase } from '#lib/supabase.js';
  import { href } from '#lib/nav.js';
  import { toast } from '#lib/toast.svelte.js';
  import { formatDate, initials } from '#lib/format.js';
  import type { FanArtWithVotes } from '#lib/types.js';

  let { artworks, error = null }: { artworks: FanArtWithVotes[]; error?: string | null } = $props();

  let dialogOpen = $state(false);
  let uploading = $state(false);
  let busyId = $state<string | null>(null);
  let title = $state('');
  let description = $state('');
  let file = $state<File | null>(null);
  let fileInput = $state<HTMLInputElement>();

  function resetForm() {
    title = '';
    description = '';
    file = null;
    if (fileInput) fileInput.value = '';
  }

  async function submit() {
    const user = auth.user;
    if (!user || !file || !title.trim()) return;
    uploading = true;

    try {
      const extension = file.name.split('.').pop() || 'png';
      const path = `${user.id}/${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage.from('fan-art').upload(path, file);
      if (uploadError) throw uploadError;

      const {
        data: { publicUrl }
      } = supabase.storage.from('fan-art').getPublicUrl(path);

      const { error: insertError } = await supabase.from('fan_art').insert({
        user_id: user.id,
        title: title.trim(),
        description: description.trim() || null,
        image_url: publicUrl
      });
      if (insertError) throw insertError;

      toast.success('Fan art submitted');
      dialogOpen = false;
      resetForm();
      await refreshAll();
    } catch (err) {
      toast.error('Could not submit fan art', err instanceof Error ? err.message : 'Please try again.');
    } finally {
      uploading = false;
    }
  }

  async function toggleVote(art: FanArtWithVotes) {
    const user = auth.user;
    if (!user) {
      toast.info('Sign in to vote', 'You need an account to vote on fan art.');
      return;
    }
    busyId = art.id;

    const existing = supabase
      .from('fan_art_votes')
      .select('id')
      .eq('fan_art_id', art.id)
      .eq('user_id', user.id)
      .maybeSingle();

    const { data } = await existing;
    const voteError = data
      ? (await supabase.from('fan_art_votes').delete().eq('id', data.id)).error
      : (await supabase.from('fan_art_votes').insert({ fan_art_id: art.id, user_id: user.id })).error;

    if (voteError) toast.error('Could not update vote', voteError.message);
    await refreshAll();
    busyId = null;
  }

  async function remove(art: FanArtWithVotes) {
    if (!window.confirm(`Delete “${art.title}”? This cannot be undone.`)) return;
    busyId = art.id;
    const { error: deleteError } = await supabase.from('fan_art').delete().eq('id', art.id);
    if (deleteError) toast.error('Could not delete fan art', deleteError.message);
    else toast.success('Fan art deleted');
    await refreshAll();
    busyId = null;
  }
</script>

<section aria-labelledby="fan-art-title">
  <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-3">
      <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15">
        <Heart class="h-4 w-4 text-accent" />
      </span>
      <h3 id="fan-art-title" class="font-mojangles text-xl text-foreground">FAN ART GALLERY</h3>
    </div>

    {#if auth.user}
      <button
        type="button"
        onclick={() => (dialogOpen = true)}
        class="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-all hover:brightness-110"
      >
        <ImagePlus class="h-4 w-4" /> Submit Art
      </button>
    {:else}
      <a
        href={href('login')}
        class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
      >
        <ImagePlus class="h-4 w-4" /> Sign in to submit
      </a>
    {/if}
  </div>

  {#if error}
    <p role="alert" class="card-surface border-destructive/30 p-4 text-sm text-destructive">
      Fan art could not be loaded: {error}
    </p>
  {:else if artworks.length === 0}
    <div class="card-surface p-10 text-center text-sm text-muted">
      No fan art yet. Be the first to submit!
    </div>
  {:else}
    <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {#each artworks as art (art.id)}
        <article class="card-surface card-interactive group overflow-hidden">
          <div class="aspect-square overflow-hidden bg-surface-2">
            <img
              src={art.image_url}
              alt={art.title}
              class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div class="p-3">
            <h4 class="truncate text-sm font-bold text-foreground">{art.title}</h4>
            {#if art.description}
              <p class="mt-1 line-clamp-2 text-xs text-muted">{art.description}</p>
            {/if}
            <div class="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onclick={() => toggleVote(art)}
                disabled={busyId === art.id}
                class="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-destructive disabled:opacity-50"
                aria-label={`Vote for ${art.title}`}
              >
                {#if busyId === art.id}
                  <Loader2 class="h-3.5 w-3.5 animate-spin" />
                {:else}
                  <Heart class="h-3.5 w-3.5" />
                {/if}
                {art.vote_count}
              </button>
              {#if auth.user?.id === art.user_id}
                <button
                  type="button"
                  onclick={() => remove(art)}
                  class="text-muted transition-colors hover:text-destructive"
                  aria-label={`Delete ${art.title}`}
                >
                  <Trash2 class="h-3.5 w-3.5" />
                </button>
              {/if}
            </div>
          </div>
        </article>
      {/each}
    </div>
  {/if}
</section>

<Modal bind:open={dialogOpen} onclose={resetForm} title="Submit Fan Art" size="sm">
  <div class="space-y-4">
    <div>
      <label for="fan-art-title-input" class="mb-1.5 block text-xs font-medium text-muted">Title</label>
      <input id="fan-art-title-input" class="field" maxlength="100" bind:value={title} placeholder="Title" />
    </div>
    <div>
      <label for="fan-art-description-input" class="mb-1.5 block text-xs font-medium text-muted">Description</label>
      <textarea
        id="fan-art-description-input"
        class="field min-h-20"
        maxlength="500"
        bind:value={description}
        placeholder="Description (optional)"
      ></textarea>
    </div>
    <div>
      <label for="fan-art-file-input" class="mb-1.5 block text-xs font-medium text-muted">Image</label>
      <input
        id="fan-art-file-input"
        bind:this={fileInput}
        type="file"
        accept="image/*"
        onchange={(event) => (file = event.currentTarget.files?.[0] ?? null)}
        class="field file:mr-3 file:rounded-lg file:border-0 file:bg-primary/15 file:px-3 file:py-1.5 file:text-xs file:text-primary"
      />
    </div>
    <button
      type="button"
      onclick={submit}
      disabled={uploading || !file || !title.trim()}
      class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-50"
    >
      {#if uploading}
        <Loader2 class="h-4 w-4 animate-spin" /> Uploading…
      {:else}
        <Upload class="h-4 w-4" /> Submit
      {/if}
    </button>
    <p class="text-[11px] text-muted">Uploaded as {auth.user ? initials(auth.user.email ?? 'You') : '—'} · recorded {formatDate(new Date())}</p>
  </div>
</Modal>
