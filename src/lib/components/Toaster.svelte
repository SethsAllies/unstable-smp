<script lang="ts">
  import { X, CheckCircle2, AlertTriangle, Info } from 'lucide-svelte';
  import { fly } from 'svelte/transition';
  import { toasts } from '#lib/toast.svelte.js';

  const tone = {
    success: 'border-primary/40 text-primary',
    error: 'border-destructive/50 text-destructive',
    info: 'border-accent/40 text-accent',
    default: 'border-border text-muted'
  } as const;
</script>

<div class="pointer-events-none fixed inset-x-3 bottom-3 z-[120] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:items-end">
  {#each toasts.items as item (item.id)}
    <div
      transition:fly={{ y: 18, duration: 220 }}
      class="card-surface pointer-events-auto flex w-full max-w-sm items-start gap-3 border p-4 {tone[item.variant]}"
      role={item.variant === 'error' ? 'alert' : 'status'}
    >
      <span class="mt-0.5 shrink-0">
        {#if item.variant === 'success'}
          <CheckCircle2 class="h-4 w-4" />
        {:else if item.variant === 'error'}
          <AlertTriangle class="h-4 w-4" />
        {:else}
          <Info class="h-4 w-4" />
        {/if}
      </span>
      <div class="min-w-0 flex-1">
        <p class="text-sm font-semibold text-foreground">{item.title}</p>
        {#if item.description}
          <p class="mt-0.5 text-xs leading-5 text-muted">{item.description}</p>
        {/if}
      </div>
      <button
        type="button"
        onclick={() => toasts.dismiss(item.id)}
        class="rounded-md p-1 text-muted transition-colors hover:text-foreground"
        aria-label="Dismiss notification"
      >
        <X class="h-3.5 w-3.5" />
      </button>
    </div>
  {/each}
</div>
