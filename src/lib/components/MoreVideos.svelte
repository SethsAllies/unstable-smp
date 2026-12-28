<script lang="ts">
  import { ChevronDown, Film, Loader2 } from 'lucide-svelte';
  import VideoCard from './VideoCard.svelte';
  import { invokeYouTube, type YouTubeVideo } from '#lib/youtube.js';

  let {
    initialVideos,
    channelIds
  }: { initialVideos: YouTubeVideo[]; channelIds: string[] } = $props();

  let extraVideos = $state<YouTubeVideo[]>([]);
  let loading = $state(false);
  let loaded = $state(false);
  let page = $state(1);
  let hasMore = $state(true);
  let error = $state<string | null>(null);

  async function loadMore() {
    loading = true;
    error = null;
    try {
      const data = await invokeYouTube({
        channelIds,
        action: 'getMoreVideos',
        maxResults: 10,
        page: loaded ? page + 1 : 1
      });

      if (Array.isArray(data?.videos)) {
        const existing = new Set([...initialVideos.map((v) => v.videoId), ...extraVideos.map((v) => v.videoId)]);
        const fresh = (data.videos as YouTubeVideo[]).filter((video) => !existing.has(video.videoId));
        extraVideos = [...extraVideos, ...fresh];
        hasMore = fresh.length >= 5;
        page += 1;
      } else {
        hasMore = false;
      }
      loaded = true;
    } catch (err) {
      error = err instanceof Error ? err.message : 'YouTube data is unavailable.';
    } finally {
      loading = false;
    }
  }
</script>

<div class="mt-6">
  {#if error}
    <p role="alert" class="mb-4 text-center text-sm text-destructive">{error}</p>
  {/if}

  {#if extraVideos.length > 0}
    <div class="mb-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
      {#each extraVideos as video (video.videoId)}
        <VideoCard {video} />
      {/each}
    </div>
  {/if}

  {#if loading}
    <div class="mb-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5" aria-hidden="true">
      {#each Array.from({ length: 5 }) as _, index (index)}
        <div class="card-surface overflow-hidden">
          <div class="skeleton aspect-video rounded-none"></div>
          <div class="space-y-2 p-3">
            <div class="skeleton h-3.5 w-full"></div>
            <div class="skeleton h-3 w-2/3"></div>
          </div>
        </div>
      {/each}
    </div>
  {/if}

  {#if hasMore}
    <div class="text-center">
      <button
        type="button"
        onclick={loadMore}
        disabled={loading}
        class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2/40 px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/50 disabled:opacity-50"
      >
        {#if loading}
          <Loader2 class="h-4 w-4 animate-spin" />
        {:else}
          <Film class="h-4 w-4" />
        {/if}
        {loaded ? 'Load More Videos' : 'More Videos'}
        {#if !loading}
          <ChevronDown class="h-4 w-4" />
        {/if}
      </button>
    </div>
  {/if}
</div>
