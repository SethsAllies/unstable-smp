<script lang="ts">
  import { Moon, Sun } from 'lucide-svelte';
  import { themeStore } from '#lib/theme.svelte.js';

  const isDark = $derived(themeStore.theme === 'dark');
</script>

<button
  type="button"
  onclick={() => themeStore.toggle()}
  class="flex h-9 w-9 items-center justify-center rounded-xl border border-border/70 bg-surface-2/60 text-muted transition-colors hover:border-primary/50 hover:text-foreground"
  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
  title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
>
  {#if isDark}
    <Sun class="h-4 w-4 text-accent" />
  {:else}
    <Moon class="h-4 w-4 text-primary" />
  {/if}
</button>
