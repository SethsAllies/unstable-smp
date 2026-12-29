<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    children,
    delay = 0,
    class: className = '',
    y = 26,
    threshold = 0.08
  }: {
    children: Snippet;
    delay?: number;
    class?: string;
    y?: number;
    threshold?: number;
  } = $props();

  let node = $state<HTMLDivElement>();
  let visible = $state(false);

  $effect(() => {
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      visible = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '80px 0px 80px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  });
</script>

<div
  bind:this={node}
  class={['transition-none', visible ? 'reveal-visible' : 'reveal-hidden', className].filter(Boolean).join(' ')}
  style:--reveal-delay={`${delay}ms`}
  style:--reveal-y={`${y}px`}
>
  {#if visible}
    {@render children()}
  {:else}
    <div aria-hidden="true" style:min-height="1px"></div>
  {/if}
</div>
