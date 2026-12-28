<script lang="ts">
  let {
    checked = $bindable(false),
    id,
    ariaLabel,
    disabled = false,
    onchange
  }: {
    checked?: boolean;
    id?: string;
    ariaLabel?: string;
    disabled?: boolean;
    onchange?: (value: boolean) => void;
  } = $props();

  function toggle() {
    if (disabled) return;
    checked = !checked;
    onchange?.(checked);
  }
</script>

<button
  type="button"
  role="switch"
  aria-checked={checked}
  aria-label={ariaLabel}
  {id}
  {disabled}
  onclick={toggle}
  class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors disabled:opacity-50 {checked
    ? 'border-primary/60 bg-primary/80'
    : 'border-border bg-surface-2'}"
>
  <span
    class="inline-block h-4 w-4 rounded-full bg-white shadow transition-transform {checked
      ? 'translate-x-5.5'
      : 'translate-x-1'}"
  ></span>
</button>
