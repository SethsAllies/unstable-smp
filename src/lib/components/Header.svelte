<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { Blocks, LogIn, LogOut, Menu, X } from 'lucide-svelte';
  import NotificationBell from './NotificationBell.svelte';
  import ThemeToggle from './ThemeToggle.svelte';
  import GlobalSearch from './GlobalSearch.svelte';
  import { auth } from '#lib/auth.svelte.js';
  import { href, stripBase } from '#lib/nav.js';
  import { toast } from '#lib/toast.svelte.js';

  const base = $derived(href('').replace(/\/$/, ''));
  const path = $derived(stripBase(page.url.pathname, base));

  let mobileOpen = $state(false);

  const navItems = [
    { label: 'HOME', path: '' },
    { label: 'PLAYERS', path: 'players' },
    { label: 'CREATORS', path: 'creators' },
    { label: 'EVENTS', path: 'events' }
  ];

  const wikiHref = $derived(`${href('')}#wiki`);

  const isActive = (itemPath: string) => {
    if (itemPath === '') return path === '/' || path === '';
    return path === `/${itemPath}` || path.startsWith(`/${itemPath}/`);
  };

  afterNavigate(() => {
    mobileOpen = false;
  });

  async function handleSignOut() {
    await auth.signOut();
    toast.show('Signed out', 'You are no longer signed in.');
  }
</script>

<div class="relative">
  <header class="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
    <div class="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
      <a href={href('')} aria-label="Unstable SMP home" class="group flex shrink-0 items-center gap-2.5">
        <span
          class="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:-rotate-6 group-hover:scale-105"
        >
          <Blocks class="h-5 w-5" />
        </span>
        <span class="font-mojangles text-sm leading-none text-foreground">
          UNSTABLE <span class="text-primary">SMP</span>
        </span>
        <span
          class="hidden rounded-md border border-accent/40 bg-accent/10 px-1.5 py-0.5 font-mojangles text-[0.55rem] leading-none text-accent sm:inline"
          title="One-year anniversary edition">1Y</span
        >
      </a>

      <nav aria-label="Main navigation" class="hidden items-center gap-1 lg:flex">
        {#each navItems as item (item.label)}
          <a
            href={href(item.path)}
            aria-current={isActive(item.path) ? 'page' : undefined}
            class="rounded-xl px-4 py-2 text-xs tracking-wider transition-all {isActive(item.path)
              ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/15'
              : 'text-muted hover:bg-surface-2/70 hover:text-foreground'}"
          >
            {item.label}
          </a>
        {/each}
        <a
          href={wikiHref}
          class="rounded-xl px-4 py-2 text-xs tracking-wider text-muted transition-all hover:bg-surface-2/70 hover:text-foreground"
        >
          WIKI
        </a>
      </nav>

      <div class="flex shrink-0 items-center gap-1.5">
        <GlobalSearch />
        <ThemeToggle />
        <NotificationBell />
        {#if auth.user}
          <button
            type="button"
            onclick={handleSignOut}
            class="hidden items-center gap-1.5 rounded-lg bg-surface-2/70 px-3 py-2 text-xs text-muted transition-colors hover:bg-surface-2 hover:text-foreground sm:flex"
            title="Sign out"
          >
            <LogOut class="h-4 w-4" />
            <span class="hidden xl:inline">Sign Out</span>
          </button>
        {:else}
          <a
            href={href('login')}
            aria-label="Sign in"
            class="hidden items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs text-primary transition-colors hover:bg-primary/20 sm:flex"
          >
            <LogIn class="h-4 w-4" />
            <span class="hidden xl:inline">Sign In</span>
          </a>
        {/if}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onclick={() => (mobileOpen = !mobileOpen)}
          class="rounded-xl p-2 text-foreground transition-colors hover:bg-surface-2/70 lg:hidden"
        >
          {#if mobileOpen}
            <X class="h-5 w-5" />
          {:else}
            <Menu class="h-5 w-5" />
          {/if}
        </button>
      </div>
    </div>

    {#if mobileOpen}
      <nav
        aria-label="Mobile navigation"
        class="border-t border-border/60 bg-background/95 px-4 pb-4 pt-3 backdrop-blur-xl sm:px-6 lg:hidden"
      >
        <div class="grid gap-1">
          {#each navItems as item (item.label)}
            <a
              href={href(item.path)}
              aria-current={isActive(item.path) ? 'page' : undefined}
              onclick={() => (mobileOpen = false)}
              class="rounded-xl px-4 py-2.5 text-xs tracking-wider transition-all {isActive(item.path)
                ? 'bg-primary text-primary-foreground'
                : 'text-muted hover:bg-surface-2/70 hover:text-foreground'}"
            >
              {item.label}
            </a>
          {/each}
          <a
            href={wikiHref}
            onclick={() => (mobileOpen = false)}
            class="rounded-xl px-4 py-2.5 text-xs tracking-wider text-muted transition-all hover:bg-surface-2/70 hover:text-foreground"
          >
            WIKI
          </a>
        </div>
        <div class="mt-3 border-t border-border/60 pt-3">
          {#if auth.user}
            <button
              type="button"
              onclick={handleSignOut}
              class="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-xs text-muted hover:bg-surface-2/70"
            >
              <LogOut class="h-4 w-4" /> Sign Out
            </button>
          {:else}
            <a
              href={href('login')}
              onclick={() => (mobileOpen = false)}
              class="flex items-center gap-2 rounded-xl px-4 py-3 text-xs text-primary hover:bg-primary/10"
            >
              <LogIn class="h-4 w-4" /> Sign In
            </a>
          {/if}
        </div>
      </nav>
    {/if}
  </header>
</div>
