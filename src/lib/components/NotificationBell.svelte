<script lang="ts">
  import { onMount } from 'svelte';
  import { Bell, Check, ExternalLink, Film, Radio, Trash2, X } from 'lucide-svelte';
  import { youtube } from '#lib/youtubeState.svelte.js';
  import { toast } from '#lib/toast.svelte.js';
  import { timeAgo } from '#lib/format.js';

  interface NotificationItem {
    id: string;
    type: 'new_video' | 'live_stream';
    message: string;
    channelName: string;
    videoId: string;
    thumbnail: string;
    timestamp: string;
    read: boolean;
  }

  const NOTIFICATIONS_KEY = 'unstable-smp-notifications';
  const SEEN_KEY = 'unstable-smp-seen-videos';

  let open = $state(false);
  let notifications = $state<NotificationItem[]>([]);
  let ready = false;
  // Non-reactive bookkeeping so processing the feed never retriggers itself.
  let seenIds = new Set<string>();

  onMount(() => {
    try {
      const storedSeen = localStorage.getItem(SEEN_KEY);
      if (storedSeen) seenIds = new Set(JSON.parse(storedSeen));
      const stored = localStorage.getItem(NOTIFICATIONS_KEY);
      if (stored) {
        notifications = JSON.parse(stored) as NotificationItem[];
      }
    } catch {
      /* Storage blocked: notifications simply stay in memory. */
    }
    ready = true;
    processFeed(youtube.videos);
  });

  function persist() {
    try {
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
      localStorage.setItem(SEEN_KEY, JSON.stringify([...seenIds]));
    } catch {
      /* Ignore blocked storage. */
    }
  }

  function processFeed(videos: typeof youtube.videos) {
    if (!ready || videos.length === 0) return;

    const fresh: NotificationItem[] = [];
    let changed = false;

    for (const video of videos) {
      if (seenIds.has(video.videoId)) continue;
      seenIds.add(video.videoId);
      changed = true;

      const hoursOld = (Date.now() - new Date(video.publishedAt).getTime()) / 3_600_000;
      if (hoursOld < 24) {
        const isLive = /live|stream/i.test(video.title);
        const item: NotificationItem = {
          id: `notif-${video.videoId}`,
          type: isLive ? 'live_stream' : 'new_video',
          message: video.title,
          channelName: video.channelName,
          videoId: video.videoId,
          thumbnail: video.thumbnailFallback || video.thumbnail,
          timestamp: new Date().toISOString(),
          read: false
        };
        fresh.push(item);
        toast.show(isLive ? 'Creator is live' : 'New video', `${video.channelName}: ${video.title.slice(0, 60)}`);
      }
    }

    if (fresh.length > 0) {
      notifications = [...fresh, ...notifications].slice(0, 50);
    }
    if (changed) persist();
  }

  $effect(() => {
    const videos = youtube.videos;
    processFeed(videos);
  });

  const unreadCount = $derived(notifications.filter((item) => !item.read).length);

  function markRead(id: string) {
    notifications = notifications.map((item) => (item.id === id ? { ...item, read: true } : item));
    persist();
  }

  function markAllRead() {
    notifications = notifications.map((item) => ({ ...item, read: true }));
    persist();
  }

  function clearAll() {
    notifications = [];
    persist();
  }

  function openItem(item: NotificationItem) {
    markRead(item.id);
    window.open(`https://youtube.com/watch?v=${item.videoId}`, '_blank', 'noopener,noreferrer');
  }
</script>

<div class="relative">
  <button
    type="button"
    onclick={() => (open = !open)}
    class="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border/70 bg-surface-2/60 text-foreground transition-colors hover:border-primary/50"
    aria-label="Notifications"
    aria-expanded={open}
  >
    <Bell class="h-4 w-4" />
    {#if unreadCount > 0}
      <span
        class="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground"
      >
        {unreadCount > 9 ? '9+' : unreadCount}
      </span>
    {/if}
  </button>

  {#if open}
    <button
      type="button"
      class="fixed inset-0 z-40 cursor-default"
      aria-label="Close notifications"
      onclick={() => (open = false)}
    ></button>

    <div class="card-surface absolute right-0 top-11 z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden sm:w-96">
      <div class="flex items-center justify-between border-b border-border/60 px-4 py-3">
        <h3 class="font-mojangles text-sm text-foreground">Notifications</h3>
        <div class="flex items-center gap-1">
          {#if unreadCount > 0}
            <button
              type="button"
              onclick={markAllRead}
              class="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
              title="Mark all as read"
              aria-label="Mark all as read"
            >
              <Check class="h-4 w-4" />
            </button>
          {/if}
          {#if notifications.length > 0}
            <button
              type="button"
              onclick={clearAll}
              class="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
              title="Clear all"
              aria-label="Clear all notifications"
            >
              <Trash2 class="h-4 w-4" />
            </button>
          {/if}
          <button
            type="button"
            onclick={() => (open = false)}
            class="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
            aria-label="Close notifications"
          >
            <X class="h-4 w-4" />
          </button>
        </div>
      </div>

      <div class="max-h-[60vh] overflow-y-auto">
        {#if notifications.length === 0}
          <div class="p-8 text-center text-muted">
            <Bell class="mx-auto mb-2 h-7 w-7 opacity-50" />
            <p class="text-sm">No notifications yet</p>
            <p class="mt-1 text-xs">You&apos;ll be notified when creators upload or go live</p>
          </div>
        {:else}
          <div class="divide-y divide-border/40">
            {#each notifications as item (item.id)}
              <button
                type="button"
                onclick={() => openItem(item)}
                class="flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-2/60 {!item.read
                  ? 'bg-primary/5'
                  : ''}"
              >
                {#if item.thumbnail}
                  <img src={item.thumbnail} alt="" class="h-10 w-16 shrink-0 rounded-lg object-cover" loading="lazy" />
                {/if}
                <span class="min-w-0 flex-1">
                  <span class="flex items-center gap-2 text-[11px] font-semibold">
                    {#if item.type === 'live_stream'}
                      <span class="inline-flex items-center gap-1 text-destructive"><Radio class="h-3 w-3" /> LIVE</span
                      >
                    {:else}
                      <span class="inline-flex items-center gap-1 text-primary"><Film class="h-3 w-3" /> NEW</span>
                    {/if}
                    {#if !item.read}
                      <span class="h-1.5 w-1.5 rounded-full bg-primary"></span>
                    {/if}
                  </span>
                  <span class="mt-1 line-clamp-2 block text-sm text-foreground">{item.message}</span>
                  <span class="mt-1 flex items-center justify-between text-[11px] text-muted">
                    <span class="truncate">{item.channelName}</span>
                    <span class="shrink-0">{timeAgo(item.timestamp)}</span>
                  </span>
                </span>
                <ExternalLink class="mt-1 h-3.5 w-3.5 shrink-0 text-muted" />
              </button>
            {/each}
          </div>
        {/if}
      </div>
    </div>
  {/if}
</div>
