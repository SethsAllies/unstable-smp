<script lang="ts">
  let {
    points,
    color = 'var(--primary)',
    valueLabel = 'records',
    height = 240
  }: {
    points: { label: string; fullLabel?: string; value: number }[];
    color?: string;
    valueLabel?: string;
    height?: number;
  } = $props();

  const W = 640;
  const PAD = { top: 18, right: 16, bottom: 34, left: 38 };

  let hovered = $state<number | null>(null);
  let svgHost = $state<HTMLDivElement>();

  const maxValue = $derived(Math.max(1, ...points.map((point) => point.value)));
  const niceMax = $derived.by(() => {
    const raw = maxValue;
    const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = magnitude >= 10 ? magnitude / 2 : 1;
    return Math.max(1, Math.ceil(raw / step) * step);
  });

  const coords = $derived.by(() => {
    if (points.length === 0) return [];
    const innerW = W - PAD.left - PAD.right;
    const innerH = height - PAD.top - PAD.bottom;
    return points.map((point, index) => ({
      ...point,
      x: PAD.left + (points.length === 1 ? innerW / 2 : (index / (points.length - 1)) * innerW),
      y: PAD.top + innerH - (point.value / niceMax) * innerH
    }));
  });

  const linePath = $derived(coords.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' '));
  const areaPath = $derived(
    coords.length
      ? `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${height - PAD.bottom} L${coords[0].x.toFixed(1)},${height - PAD.bottom} Z`
      : ''
  );

  const yTicks = $derived(
    Array.from({ length: 5 }, (_, index) => {
      const value = Math.round((niceMax / 4) * index);
      const y = PAD.top + (height - PAD.top - PAD.bottom) * (1 - index / 4);
      return { value, y };
    })
  );

  function handleMove(event: PointerEvent) {
    if (!svgHost || coords.length === 0) return;
    const rect = svgHost.getBoundingClientRect();
    const relative = ((event.clientX - rect.left) / rect.width) * W;
    let nearest = 0;
    let best = Infinity;
    coords.forEach((point, index) => {
      const distance = Math.abs(point.x - relative);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    hovered = nearest;
  }

  const activePoint = $derived(hovered !== null ? coords[hovered] : null);
  const labelStep = $derived(Math.max(1, Math.ceil(points.length / 6)));
</script>

<div class="w-full">
  <div
    bind:this={svgHost}
    class="relative w-full"
    role="img"
    aria-label={`Line chart of ${valueLabel} over time`}
    onpointermove={handleMove}
    onpointerleave={() => (hovered = null)}
  >
    <svg viewBox={`0 0 ${W} ${height}`} class="h-auto w-full overflow-visible" preserveAspectRatio="xMidYMid meet">
      {#each yTicks as tick (tick.value)}
        <line x1={PAD.left} x2={W - PAD.right} y1={tick.y} y2={tick.y} stroke="var(--border)" stroke-dasharray="3 5" stroke-width="1" />
        <text x={PAD.left - 8} y={tick.y + 4} text-anchor="end" font-size="11" fill="var(--muted)">{tick.value}</text>
      {/each}

      {#each coords as point, index (point.label)}
        {#if index % labelStep === 0 || index === coords.length - 1}
          <text x={point.x} y={height - 10} text-anchor="middle" font-size="11" fill="var(--muted)">{point.label}</text>
        {/if}
      {/each}

      {#if coords.length > 1}
        <path d={areaPath} fill={color} opacity="0.12" />
        <path d={linePath} fill="none" stroke={color} stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
      {/if}

      {#if activePoint}
        <line x1={activePoint.x} x2={activePoint.x} y1={PAD.top} y2={height - PAD.bottom} stroke={color} stroke-width="1" stroke-dasharray="3 3" opacity="0.6" />
      {/if}

      {#each coords as point, index (point.label)}
        <circle
          cx={point.x}
          cy={point.y}
          r={hovered === index ? 5 : 3}
          fill="var(--background)"
          stroke={color}
          stroke-width="2"
        >
          <title>{point.fullLabel ?? point.label}: {point.value} {valueLabel}</title>
        </circle>
      {/each}
    </svg>

    {#if activePoint}
      <div
        class="card-surface pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap px-2.5 py-1.5 text-[11px]"
        style:left={`${(activePoint.x / W) * 100}%`}
      >
        <span class="block font-semibold text-foreground">{activePoint.value} {valueLabel}</span>
        <span class="block text-muted">{activePoint.fullLabel ?? activePoint.label}</span>
      </div>
    {/if}
  </div>

  <table class="sr-only">
    <caption>{valueLabel} over time</caption>
    <thead>
      <tr><th scope="col">Period</th><th scope="col">Total</th></tr>
    </thead>
    <tbody>
      {#each points as point (point.label)}
        <tr><td>{point.fullLabel ?? point.label}</td><td>{point.value}</td></tr>
      {/each}
    </tbody>
  </table>
</div>
