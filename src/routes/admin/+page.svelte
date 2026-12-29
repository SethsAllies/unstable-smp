<script lang="ts">
  import { goto } from '$app/navigation';
  import { ArrowLeft, BarChart3, BookOpen, FileText, LayoutTemplate, Loader2, LogOut, Newspaper, ShieldAlert, Users } from 'lucide-svelte';
  import ChangelogManager from '#lib/components/admin/ChangelogManager.svelte';
  import NewsManager from '#lib/components/admin/NewsManager.svelte';
  import PlayerManagement from '#lib/components/admin/PlayerManagement.svelte';
  import PollsManager from '#lib/components/admin/PollsManager.svelte';
  import SiteContentManagement from '#lib/components/admin/SiteContentManagement.svelte';
  import WikiManager from '#lib/components/admin/WikiManager.svelte';
  import WikiRefreshControl from '#lib/components/WikiRefreshControl.svelte';
  import { auth } from '#lib/auth.svelte.js';
  import { href } from '#lib/nav.js';
  import { toast } from '#lib/toast.svelte.js';

  type Tab = 'website' | 'changelog' | 'wiki' | 'polls' | 'news' | 'players';

  const tabs = [
    { key: 'website', label: 'Website & AI', icon: LayoutTemplate },
    { key: 'changelog', label: 'Changelog', icon: Newspaper },
    { key: 'wiki', label: 'Wiki', icon: BookOpen },
    { key: 'polls', label: 'Polls', icon: BarChart3 },
    { key: 'news', label: 'News', icon: FileText },
    { key: 'players', label: 'Players', icon: Users }
  ] as const satisfies readonly { key: Tab; label: string; icon: typeof LayoutTemplate }[];

  let tab = $state<Tab>('website');
  let contentVersion = $state(0);

  $effect(() => {
    if (!auth.loading && !auth.user) {
      void goto(href('login'));
    }
  });

  async function signOut() {
    await auth.signOut();
    toast.show('Signed out');
    await goto(href('login'));
  }
</script>

<svelte:head>
  <title>Admin Panel — Unstable SMP</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
  {#if auth.loading || !auth.user}
    <div class="flex min-h-[50vh] items-center justify-center gap-3 text-muted">
      <Loader2 class="h-5 w-5 animate-spin" /> Checking your session…
    </div>
  {:else if !auth.isAdmin}
    <div class="mx-auto max-w-md">
      <div class="card-surface p-8 text-center">
        <ShieldAlert class="mx-auto mb-3 h-10 w-10 text-destructive" />
        <h1 class="font-mojangles text-xl text-foreground">Access Denied</h1>
        <p class="mt-2 text-sm text-muted">You don&apos;t have admin privileges.</p>
        <div class="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={href('')}
            class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-4 py-2.5 text-sm font-medium text-foreground hover:border-primary/50"
          >
            <ArrowLeft class="h-4 w-4" /> Back to Dashboard
          </a>
          <button
            type="button"
            onclick={signOut}
            class="inline-flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/20"
          >
            <LogOut class="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    </div>
  {:else}
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <a
          href={href('')}
          class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
        >
          <ArrowLeft class="h-4 w-4" /> Dashboard
        </a>
        <h1 class="font-mojangles text-2xl text-foreground">Admin Panel</h1>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-sm text-muted">{auth.user.email}</span>
        <button
          type="button"
          onclick={signOut}
          class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
        >
          <LogOut class="h-4 w-4" /> Sign Out
        </button>
      </div>
    </div>

    <div class="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
      {#each tabs as item (item.key)}
        <button
          type="button"
          role="tab"
          aria-selected={tab === item.key}
          onclick={() => (tab = item.key)}
          class="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-all {tab === item.key
            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/15'
            : 'border border-border bg-surface-2/40 text-muted hover:border-primary/40 hover:text-foreground'}"
        >
          <item.icon class="h-4 w-4" /> {item.label}
        </button>
      {/each}
    </div>

    <div class="mt-6">
      {#if tab === 'website'}
        <div class="space-y-8">
          <WikiRefreshControl
            onUpdated={() => {
              contentVersion += 1;
            }}
          />
          <SiteContentManagement {contentVersion} />
        </div>
      {:else if tab === 'changelog'}
        <ChangelogManager />
      {:else if tab === 'wiki'}
        <WikiManager />
      {:else if tab === 'polls'}
        <PollsManager />
      {:else if tab === 'news'}
        <NewsManager />
      {:else if tab === 'players'}
        <PlayerManagement />
      {/if}
    </div>
  {/if}
</div>
