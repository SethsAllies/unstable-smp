<script lang="ts">
  import { CheckCircle2, Loader2, Mail } from 'lucide-svelte';
  import { supabase } from '#lib/supabase.js';
  import { toast } from '#lib/toast.svelte.js';

  let email = $state('');
  let loading = $state(false);
  let subscribed = $state(false);

  async function subscribe(event: SubmitEvent) {
    event.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (!normalized || !normalized.includes('@')) {
      toast.error('Enter a valid email address');
      return;
    }

    loading = true;
    try {
      const { error } = await supabase.from('newsletter_subscribers').insert({ email: normalized });

      if (error) {
        if (error.code === '23505') {
          toast.info('You are already subscribed');
          subscribed = true;
        } else {
          throw error;
        }
      } else {
        try {
          await supabase.functions.invoke('send-newsletter-confirmation', { body: { email: normalized } });
        } catch (emailError) {
          // The subscription itself succeeded; confirmation delivery is best-effort.
          console.error('[unstable-smp] newsletter confirmation email failed', emailError);
        }
        subscribed = true;
        toast.success('Subscribed', 'Check your email for a confirmation.');
      }
    } catch (error) {
      toast.error('Subscription failed', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      loading = false;
    }
  }
</script>

<div class="card-surface p-6">
  {#if subscribed}
    <div class="text-center">
      <CheckCircle2 class="mx-auto mb-3 h-10 w-10 text-primary" />
      <h4 class="font-mojangles text-lg text-foreground">You&apos;re subscribed</h4>
      <p class="mt-1 text-sm text-muted">You&apos;ll receive updates when creators go live or post new content.</p>
    </div>
  {:else}
    <div class="mb-4 flex items-center gap-3">
      <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15">
        <Mail class="h-5 w-5 text-primary" />
      </span>
      <div>
        <h4 class="font-mojangles text-base text-foreground">Stay Updated</h4>
        <p class="text-xs text-muted">Get notified about live streams and new videos</p>
      </div>
    </div>

    <form onsubmit={subscribe} class="flex flex-col gap-2 sm:flex-row">
      <label for="newsletter-email" class="sr-only">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Enter your email"
        bind:value={email}
        disabled={loading}
        class="field sm:flex-1"
      />
      <button
        type="submit"
        disabled={loading}
        class="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
      >
        {#if loading}
          <Loader2 class="h-4 w-4 animate-spin" />
        {:else}
          Subscribe
        {/if}
      </button>
    </form>
    <p class="mt-2 text-[11px] text-muted">Only important updates. No spam, ever.</p>
  {/if}
</div>
