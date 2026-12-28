<script lang="ts">
  import { onMount } from 'svelte';

  let { density = 28, class: className = '' }: { density?: number; class?: string } = $props();

  let canvas = $state<HTMLCanvasElement>();
  let host = $state<HTMLDivElement>();

  onMount(() => {
    if (!canvas || !host) return;
    const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;

    type Particle = {
      x: number;
      y: number;
      size: number;
      speed: number;
      drift: number;
      phase: number;
      twinkle: number;
      tone: 0 | 1;
    };

    const particles: Particle[] = [];
    const random = (min: number, max: number) => Math.random() * (max - min) + min;
    const readTone = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        a: styles.getPropertyValue('--particle-a').trim() || '61 220 132',
        b: styles.getPropertyValue('--particle-b').trim() || '243 181 63'
      };
    };
    let tones = readTone();

    function resize() {
      if (!canvas || !host) return;
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      particles.length = 0;
      const count = Math.max(10, Math.min(density * 2, Math.round((width * height) / 32000)));
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: random(0, width),
          y: random(0, height),
          size: Math.round(random(2, 6)),
          speed: random(6, 20),
          drift: random(-8, 8),
          phase: random(0, Math.PI * 2),
          twinkle: random(0.4, 1),
          tone: Math.random() > 0.72 ? 1 : 0
        });
      }
    }

    let last = performance.now();
    function frame(now: number) {
      if (!running || !ctx) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += dt * 0.9;
        p.y -= p.speed * dt;
        p.x += Math.sin(p.phase) * p.drift * dt;

        if (p.y < -12) {
          p.y = height + 8;
          p.x = random(0, width);
        }
        if (p.x < -12) p.x = width + 8;
        if (p.x > width + 12) p.x = -8;

        const alpha = (0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase * p.twinkle))) * 0.55;
        ctx.fillStyle = `rgb(${p.tone === 0 ? tones.a : tones.b} / ${alpha.toFixed(3)})`;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }

      raf = requestAnimationFrame(frame);
    }

    const observer = new ResizeObserver(() => {
      resize();
      seed();
    });
    observer.observe(host);
    const onVisibility = () => {
      running = document.visibilityState === 'visible';
      if (running) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        cancelAnimationFrame(raf);
      }
    };
    const themeObserver = new MutationObserver(() => {
      tones = readTone();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    resize();
    seed();
    raf = requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  });
</script>

<div bind:this={host} class={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
  <canvas bind:this={canvas}></canvas>
</div>
