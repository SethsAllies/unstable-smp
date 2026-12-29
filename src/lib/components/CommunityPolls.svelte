<script lang="ts">
  import { refreshAll } from '$app/navigation';
  import { BarChart3, Check, Loader2, LogIn } from 'lucide-svelte';
  import { auth } from '#lib/auth.svelte.js';
  import { supabase } from '#lib/supabase.js';
  import { href } from '#lib/nav.js';
  import { toast } from '#lib/toast.svelte.js';
  import type { PollWithOptions } from '#lib/types.js';

  let { polls, error = null }: { polls: PollWithOptions[]; error?: string | null } = $props();

  let userVotes = $state<Record<string, string>>({});
  let voting = $state<string | null>(null);

  $effect(() => {
    const user = auth.user;
    if (!user) {
      userVotes = {};
      return;
    }
    supabase
      .from('poll_votes')
      .select('poll_id, option_id')
      .eq('user_id', user.id)
      .then(({ data }) => {
        if (!data) return;
        const next: Record<string, string> = {};
        for (const vote of data) next[vote.poll_id] = vote.option_id;
        userVotes = next;
      });
  });

  const pollViews = $derived(
    polls.map((poll) => {
      const myVote = auth.user ? (userVotes[poll.id] ?? poll.userVoteOptionId ?? null) : null;
      const hasVoted = !!myVote;
      return {
        ...poll,
        myVote,
        hasVoted,
        options: poll.options.map((option) => ({
          ...option,
          isMine: myVote === option.id,
          pct: poll.totalVotes > 0 ? Math.round((option.vote_count / poll.totalVotes) * 100) : 0
        }))
      };
    })
  );

  async function vote(pollId: string, optionId: string) {
    const user = auth.user;
    if (!user || voting) return;
    voting = optionId;

    const { error: insertError } = await supabase.from('poll_votes').insert({
      poll_id: pollId,
      option_id: optionId,
      user_id: user.id
    });

    if (insertError) {
      if (insertError.code === '23505') {
        toast.error('Already voted', 'You can only vote once per poll.');
      } else {
        toast.error('Could not record vote', insertError.message);
      }
    } else {
      userVotes = { ...userVotes, [pollId]: optionId };
      toast.success('Vote recorded');
      await refreshAll();
    }

    voting = null;
  }
</script>

{#if error}
  <p role="alert" class="card-surface border-destructive/30 p-4 text-sm text-destructive">
    Community polls could not be loaded: {error}
  </p>
{:else if polls.length > 0}
  <section aria-labelledby="polls-title">
    <div class="mb-6 flex items-center gap-3">
      <BarChart3 class="h-5 w-5 text-accent" />
      <h3 id="polls-title" class="font-mojangles text-xl text-foreground">COMMUNITY POLLS</h3>
    </div>

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {#each pollViews as poll (poll.id)}
        <article class="card-surface flex flex-col p-5">
          <div class="mb-1 flex items-start justify-between gap-3">
            <span class="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase text-accent">
              {poll.poll_type.replace('_', ' ')}
            </span>
            <span class="text-xs text-muted">{poll.totalVotes} vote{poll.totalVotes === 1 ? '' : 's'}</span>
          </div>
          <h4 class="mt-2 text-sm font-bold text-foreground">{poll.question}</h4>
          {#if poll.description}
            <p class="mb-3 mt-1 text-xs leading-5 text-muted">{poll.description}</p>
          {/if}

          <div class="mt-2 space-y-2">
            {#each poll.options as option (option.id)}
              <button
                type="button"
                disabled={!auth.user || poll.hasVoted || voting === option.id}
                onclick={() => vote(poll.id, option.id)}
                class="relative w-full overflow-hidden rounded-lg border p-3 text-left transition-all disabled:cursor-default {option.isMine
                  ? 'border-primary bg-primary/10'
                  : poll.hasVoted
                    ? 'border-border/50 bg-surface-2/30'
                    : 'border-border/60 bg-surface-2/40 hover:border-primary/50 disabled:opacity-70'}"
              >
                {#if poll.hasVoted}
                  <span
                    class="absolute inset-y-0 left-0 bg-primary/10 transition-all duration-500"
                    style:width={`${option.pct}%`}
                  ></span>
                {/if}
                <span class="relative flex items-center justify-between gap-2">
                  <span class="flex items-center gap-2 text-sm text-foreground">
                    {#if option.isMine}
                      <Check class="h-3.5 w-3.5 text-primary" />
                    {/if}
                    {option.label}
                  </span>
                  {#if poll.hasVoted}
                    <span class="text-xs font-bold text-muted">{option.pct}%</span>
                  {:else if voting === option.id}
                    <Loader2 class="h-3.5 w-3.5 animate-spin text-muted" />
                  {/if}
                </span>
              </button>
            {/each}
          </div>

          {#if !auth.user}
            <a
              href={href('login')}
              class="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-2/40 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
            >
              <LogIn class="h-3.5 w-3.5" /> Sign in to vote
            </a>
          {/if}
        </article>
      {/each}
    </div>
  </section>
{/if}
