<script lang="ts">
  import { onMount } from 'svelte';
  import { Bell, Check, X } from 'lucide-svelte';
  import { toast } from '#lib/toast.svelte.js';

  const DISMISS_KEY = 'push-notification-dismissed';

  let supported = $state(false);
  let permission = $state<NotificationPermission | 'unsupported'>('unsupported');
  let dismissed = $state(true);

  onMount(() => {
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) === 'true';
    } catch {
      dismissed = false;
    }
    if ('Notification' in window) {
      supported = true;
      permission = Notification.permission;
    }
  });

  const visible = $derived(supported && !dismissed && permission !== 'granted' && permission !== 'denied');

  async function enable() {
    try {
      permission = await Notification.requestPermission();
      if (permission === 'granted') {
        toast.success('Notifications enabled', 'You will be alerted when creators go live.');
      } else {
        toast.error('Notifications blocked', 'You can enable them in your browser settings.');
      }
    } catch {
      toast.error('Notifications unavailable', 'Your browser refused the permission request.');
    }
  }

  function dismiss() {
    dismissed = true;
    try {
      localStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      /* Ignore blocked storage. */
    }
  }
</script>

{#if visible}
  <div class="card-surface flex flex-wrap items-center justify-between gap-3 border-primary/25 p-4">
    <div class="flex items-center gap-3">
      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15">
        <Bell class="h-5 w-5 text-primary" />
      </span>
      <div>
        <p class="text-sm font-semibold text-foreground">Enable Live Notifications</p>
        <p class="text-xs text-muted">Get instant alerts when your favorite creators go live</p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <button
        type="button"
        onclick={dismiss}
        class="rounded-lg p-2 text-muted transition-colors hover:text-foreground"
        aria-label="Dismiss notification permission prompt"
      >
        <X class="h-4 w-4" />
      </button>
      <button
        type="button"
        onclick={enable}
        class="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-all hover:brightness-110"
      >
        <Check class="h-4 w-4" /> Enable
      </button>
    </div>
  </div>
{/if}
