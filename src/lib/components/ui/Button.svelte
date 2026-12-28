<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    variant = 'primary',
    size = 'md',
    type = 'button',
    class: className = '',
    disabled = false,
    title,
    onclick,
    children,
    ...rest
  }: {
    variant?: 'primary' | 'outline' | 'ghost' | 'danger' | 'accent';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    type?: 'button' | 'submit' | 'reset';
    class?: string;
    disabled?: boolean;
    title?: string;
    onclick?: (event: MouseEvent) => void;
    children: Snippet;
    [key: string]: unknown;
  } = $props();

  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50';

  const variants = {
    primary: 'bg-primary text-primary-foreground hover:brightness-110 shadow-lg shadow-primary/15',
    accent: 'bg-accent text-accent-foreground hover:brightness-110 shadow-lg shadow-accent/15',
    outline: 'border border-border bg-surface-2/40 text-foreground hover:border-primary/50 hover:bg-surface-2',
    ghost: 'text-muted hover:bg-surface-2/70 hover:text-foreground',
    danger: 'border border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/20'
  } as const;

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-sm',
    icon: 'h-9 w-9 p-0'
  } as const;
</script>

<button
  {type}
  {disabled}
  {title}
  {onclick}
  class={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
  {...rest}
>
  {@render children()}
</button>
