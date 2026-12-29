<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    eyebrow,
    title,
    description,
    id,
    align = 'left',
    actions
  }: {
    eyebrow?: string;
    title: string;
    description?: string;
    id?: string;
    align?: 'left' | 'center' | 'split';
    actions?: Snippet;
  } = $props();
</script>

<div
  class={[
    'flex flex-col gap-4',
    align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
    align === 'left' ? 'items-start' : ''
  ]
    .filter(Boolean)
    .join(' ')}
>
  <div class={align === 'center' ? 'max-w-2xl' : 'max-w-2xl'}>
    {#if eyebrow}
      <p class="eyebrow text-primary">{eyebrow}</p>
    {/if}
    <h2 {id} class="mt-2 font-mojangles text-2xl leading-tight text-foreground md:text-3xl">{title}</h2>
    {#if description}
      <p class="mt-3 max-w-2xl text-sm leading-6 text-muted md:text-base">{description}</p>
    {/if}
  </div>
  {#if actions}
    <div class="flex shrink-0 flex-wrap items-center gap-2">{@render actions()}</div>
  {/if}
</div>
