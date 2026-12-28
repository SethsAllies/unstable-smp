<script lang="ts">
  import { refreshAll } from '$app/navigation';
  import { Loader2, Sparkles } from 'lucide-svelte';
  import { auth } from '#lib/auth.svelte.js';
  import { supabase, SUPABASE_ANON_KEY, SUPABASE_URL } from '#lib/supabase.js';

  let { onUpdated }: { onUpdated?: () => void | Promise<void> } = $props();

  let query = $state('');
  let status = $state('');
  let pending = $state(false);
  let failed = $state(false);

  async function runRefresh() {
    pending = true;
    failed = false;
    status = 'Connecting to the wiki…';

    try {
      const {
        data: { session }
      } = await supabase.auth.getSession();
      if (!session) throw new Error('Sign in as an administrator to refresh information.');

      const response = await fetch(`${SUPABASE_URL}/functions/v1/wiki-scraper`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          apikey: SUPABASE_ANON_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action: 'ai-refresh', query: query.trim() || undefined })
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Wiki refresh could not start.');
      }
      if (!response.body) throw new Error('The refresh returned no progress.');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let success = false;
      let failure = '';

      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = JSON.parse(line);
        if (event.progress) status = event.progress;
        if (event.error) {
          failure = `${event.error}${event.savedRecords ? ` ${event.savedRecords} records were saved before the failure; review them before retrying.` : ''}`;
        }
        if (event.success) {
          success = true;
          status = `Updated homepage content, ${event.heroUpdated || 0} hero slides, ${
            (event.articlesAdded || 0) + (event.articlesUpdated || 0)
          } wiki articles, ${event.newsUpdated || 0} news summaries, ${event.biographiesUpdated || 0} biographies, and ${
            event.loreUpdated || 0
          } timeline entries.`;
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        lines.forEach(consume);
        if (done) {
          consume(buffer);
          break;
        }
      }

      await refreshAll();
      await onUpdated?.();

      if (failure) throw new Error(failure);
      if (!success) throw new Error('The refresh ended without confirmation. Review saved information before retrying.');
    } catch (error) {
      failed = true;
      status = error instanceof Error ? error.message : 'Wiki refresh failed.';
    } finally {
      pending = false;
    }
  }
</script>

{#if auth.isAdmin}
  <div class="card-surface space-y-3 border-primary/25 p-4">
    <p class="text-sm leading-6 text-muted">
      Search the Unstable Universe wiki and update editable homepage content, hero slides, articles, news summaries,
      existing player biographies, and the lore timeline. Uses workspace AI credits; timeline revisions are labeled
      separately from story dates.
    </p>
    <div class="flex flex-col gap-3 sm:flex-row">
      <input
        class="field sm:flex-1"
        aria-label="Wiki refresh search"
        placeholder="Optional wiki topic; leave blank for recent revisions"
        maxlength="120"
        bind:value={query}
        disabled={pending}
      />
      <button
        type="button"
        onclick={runRefresh}
        disabled={pending}
        class="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
      >
        {#if pending}
          <Loader2 class="h-4 w-4 animate-spin" />
        {:else}
          <Sparkles class="h-4 w-4" />
        {/if}
        {pending ? 'Refreshing website…' : 'AI Search & Site Refresh'}
      </button>
    </div>
    {#if status}
      <p role="status" class="text-sm {failed ? 'text-destructive' : 'text-muted'}">{status}</p>
    {/if}
  </div>
{/if}
