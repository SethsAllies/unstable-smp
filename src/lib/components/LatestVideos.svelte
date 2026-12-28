<script lang="ts">
  import { Loader2, Play, Radio } from 'lucide-svelte';
  import MoreVideos from './MoreVideos.svelte';
  import VideoCard from './VideoCard.svelte';
  import { CREATOR_CHANNEL_IDS } from '#lib/creators.js';
  import { href } from '#lib/nav.js';
  import { youtube } from '#lib/youtubeState.svelte.js';

  const channelIds = Object.values(CREATOR_CHANNEL_IDS);
  const shown = $derived(youtube.videos.slice(0, 5));
</script>

<section id="latest-videos" aria-labelledby="latest-videos-title" class="scroll-mt-24">
  <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
    <div class="flex items-center gap-3">
      <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/15">
        <Play class="h-5 w-5 text-destructive" />
      </span>
      <div>
        <h3 id="latest-videos-title" class="font-mojangles text-xl text-foreground">LATEST VIDEOS</h3>
        <p class="mt-1 text-xs text-muted">Fresh uploads from across the official creator lineup.</p>
      </div>
      {#if youtube.videosLoading}
        <Loader2 class="h-4 w-4 animate-spin text-muted" aria-hidden="true" />
      {/if}
    </div>
  </div>

  <div class="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
    {#if youtube.videosLoading && youtube.videos.length === 0}
      {#each Array.from({ length: 5 }) as _, index (index)}
        <div class="card-surface overflow-hidden">
          <div class="skeleton aspect-video rounded-none"></div>
          <div class="space-y-2 p-3">
            <div class="skeleton h-3.5 w-full"></div>
            <div class="skeleton h-3 w-2/3"></div>
          </div>
        </div>
      {/each}
    {:else if youtube.videosError}
      <div role="alert" class="card-surface col-span-full flex flex-col items-center p-8 text-center">
        <Radio class="mb-3 h-8 w-8 text-destructive" />
        <p class="text-sm text-destructive">{youtube.videosError}</p>
        <a href={href('creators')} class="mt-4 text-xs text-primary link-underline">Browse creator channels</a>
      </div>
    {:else if shown.length > 0}
      {#each shown as video (video.videoId)}
        <VideoCard {video} />
      {/each}
    {:else}
      <p class="card-surface col-span-full p-8 text-center text-sm text-muted">No videos available yet.</p>
    {/if}
  </div>

  {#if !youtube.videosLoading && !youtube.videosError && youtube.videos.length > 0}
    <MoreVideos initialVideos={youtube.videos} {channelIds} />
  {/if}
</section>
