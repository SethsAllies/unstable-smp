<script lang="ts">
  import type { Snippet } from 'svelte';
  import Reveal from './Reveal.svelte';

  let {
    id,
    eyebrow,
    title,
    description,
    children
  }: {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    children: Snippet;
  } = $props();
</script>

<section {id} aria-labelledby={`${id}-title`} class="scroll-mt-24">
  <Reveal>
    <div class="grid gap-5 border-t border-border/70 pt-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
      <div>
        <p class="eyebrow text-primary">{eyebrow}</p>
        <h2 id={`${id}-title`} class="mt-3 max-w-xl font-mojangles text-3xl leading-tight text-foreground md:text-4xl">
          {title}
        </h2>
      </div>
      <p class="max-w-xl text-sm leading-6 text-muted md:justify-self-end md:text-base">{description}</p>
    </div>
  </Reveal>
  <div class="mt-10 space-y-10">{@render children()}</div>
</section>
