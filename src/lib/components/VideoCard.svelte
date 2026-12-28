<script lang="ts">
  import { Play } from 'lucide-svelte';
  import { timeAgo } from '#lib/format.js';
  import type { YouTubeVideo } from '#lib/youtube.js';

  let { video }: { video: YouTubeVideo } = $props();
  let imageFailed = $state(false);
</script>

<a
  href={`https://www.youtube.com/watch?v=${video.videoId}`}
  target="_blank"
  rel="noopener noreferrer"
  class="card-surface card-interactive card-hover group block overflow-hidden"
>
  <div class="relative aspect-video overflow-hidden bg-surface-2">
    <img
      src={imageFailed && video.thumbnailFallback ? video.thumbnailFallback : video.thumbnail}
      alt={video.title}
      class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      loading="lazy"
      onerror={() => (imageFailed = true)}
    />
    <span class="absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 transition-opacity group-hover:opacity-100">
      <span class="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Play class="ml-0.5 h-5 w-5" />
      </span>
    </span>
  </div>
  <div class="p-3">
    <h4 class="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
      {video.title}
    </h4>
    <p class="mt-1.5 truncate text-xs text-muted">{video.channelName}</p>
    <p class="mt-0.5 text-[11px] text-muted/80">
      {#if video.viewCount}{video.viewCount} · {/if}{timeAgo(video.publishedAt)}
    </p>
  </div>
</a>
