<script lang="ts">
  import type { Snippet } from 'svelte';
  import { X } from 'lucide-svelte';

  let {
    open = $bindable(false),
    title,
    description,
    size = 'md',
    onclose,
    children
  }: {
    open?: boolean;
    title: string;
    description?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    onclose?: () => void;
    children: Snippet;
  } = $props();

  let dialog = $state<HTMLDialogElement>();

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  });

  function handleClose() {
    open = false;
    onclose?.();
  }

  function handleBackdrop(event: MouseEvent) {
    if (event.target === dialog) handleClose();
  }

  const widths = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-3xl'
  } as const;
</script>

<dialog
  bind:this={dialog}
  onclose={handleClose}
  onclick={handleBackdrop}
  class="card-surface fixed inset-0 z-[110] m-auto hidden w-[calc(100vw-2rem)] overflow-visible bg-transparent p-0 backdrop:bg-background/80 backdrop:backdrop-blur-sm open:block {widths[
    size
  ]}"
  aria-label={title}
>
  <div class="card-surface flex max-h-[85vh] flex-col overflow-hidden !shadow-2xl">
    <header class="flex items-start justify-between gap-4 border-b border-border/70 px-5 py-4">
      <div class="min-w-0">
        <h2 class="truncate font-mojangles text-base text-foreground">{title}</h2>
        {#if description}
          <p class="mt-1 text-xs leading-5 text-muted">{description}</p>
        {/if}
      </div>
      <button
        type="button"
        onclick={handleClose}
        class="shrink-0 rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        aria-label="Close dialog"
      >
        <X class="h-4 w-4" />
      </button>
    </header>
    <div class="min-h-0 flex-1 overflow-y-auto p-5">
      {@render children()}
    </div>
  </div>
</dialog>
