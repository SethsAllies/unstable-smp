<script lang="ts">
  import { onMount } from 'svelte';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  let {
    value,
    label,
    duration = 1600,
    compact = false,
    suffix = ''
  }: {
    value: number;
    label: string;
    duration?: number;
    compact?: boolean;
    suffix?: string;
  } = $props();

  let node = $state<HTMLDivElement>();
  const display = tweened(0, { easing: cubicOut });
  let started = false;

  function run() {
    if (started) return;
    started = true;

    const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    void display.set(value, { duration: reduced ? 0 : duration });
  }

  $effect(() => {
    // Once visible, follow the real value if live data arrives after hydration.
    const target = value;
    if (started) void display.set(target, { duration: 420 });
  });

  onMount(() => {
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      run();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  });

  const formatted = $derived.by(() => {
    const current = Math.round($display);
    if (!compact) return current.toLocaleString('en-US');
    if (current >= 1_000_000) return `${(current / 1_000_000).toFixed(1)}M`;
    if (current >= 10_000) return `${Math.round(current / 1000)}K`;
    return current.toLocaleString('en-US');
  });
</script>

<div bind:this={node} class="flex flex-col gap-1.5">
  <span class="font-mojangles text-2xl leading-none text-foreground tabular-nums md:text-3xl" aria-hidden="true">
    {formatted}{suffix}
  </span>
  <span class="sr-only">{value.toLocaleString('en-US')}{suffix} {label}</span>
  <span class="eyebrow text-[0.62rem] leading-tight text-muted">{label}</span>
</div>
