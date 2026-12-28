<script lang="ts">
  let {
    rows,
    legend,
    emptyLabel = 'No player statistics recorded yet.'
  }: {
    rows: { label: string; segments: { name: string; value: number }[] }[];
    legend: { name: string; color: string }[];
    emptyLabel?: string;
  } = $props();

  const maxValue = $derived(Math.max(1, ...rows.flatMap((row) => row.segments.map((segment) => segment.value))));
  const hasValues = $derived(rows.some((row) => row.segments.some((segment) => segment.value > 0)));

  function colorFor(name: string): string {
    return legend.find((item) => item.name === name)?.color ?? 'var(--primary)';
  }
</script>

{#if rows.length === 0}
  <p class="py-10 text-center text-sm text-muted">{emptyLabel}</p>
{:else}
  <div>
    <ul class="mb-5 flex flex-wrap gap-x-4 gap-y-2" aria-label="Legend">
      {#each legend as item (item.name)}
        <li class="inline-flex items-center gap-2 text-xs text-muted">
          <span class="h-2.5 w-2.5 rounded-sm" style:background={item.color}></span>{item.name}
        </li>
      {/each}
    </ul>

    {#if !hasValues}
      <p class="mb-5 rounded-xl border border-border/70 bg-surface-2/40 p-3 text-xs text-muted">
        Recorded scores for this group are currently all zero — the chart shows the real database values.
      </p>
    {/if}

    <div class="space-y-4">
      {#each rows as row (row.label)}
        <div class="grid gap-2 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-4">
          <span class="truncate text-sm font-semibold text-foreground">{row.label}</span>
          <div class="space-y-1.5">
            {#each row.segments as segment (segment.name)}
              <div class="flex items-center gap-2">
                <div class="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                  <div
                    class="h-full rounded-full transition-[width] duration-700 ease-out"
                    style:width={`${Math.max(segment.value > 0 ? 2 : 0, (segment.value / maxValue) * 100)}%`}
                    style:background={colorFor(segment.name)}
                  ></div>
                </div>
                <span class="w-10 shrink-0 text-right text-xs tabular-nums text-muted">{segment.value}</span>
              </div>
            {/each}
          </div>
        </div>
      {/each}
    </div>

    <table class="sr-only">
      <caption>Recorded player statistics</caption>
      <thead>
        <tr>
          <th scope="col">Player</th>
          {#each legend as item (item.name)}
            <th scope="col">{item.name}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each rows as row (row.label)}
          <tr>
            <td>{row.label}</td>
            {#each row.segments as segment (segment.name)}
              <td>{segment.value}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{/if}
