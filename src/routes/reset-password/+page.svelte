<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { ArrowLeft, KeyRound, Loader2 } from 'lucide-svelte';
  import { supabase } from '#lib/supabase.js';
  import { href } from '#lib/nav.js';
  import { toast } from '#lib/toast.svelte.js';

  let password = $state('');
  let confirmPassword = $state('');
  let loading = $state(false);
  let checked = $state(false);
  let isRecovery = $state(false);

  onMount(() => {
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    if (hashParams.get('type') === 'recovery') {
      isRecovery = true;
    }

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        isRecovery = true;
        checked = true;
      }
    });

    supabase.auth.getSession().then(() => {
      checked = true;
    });

    return () => subscription.unsubscribe();
  });

  async function handleReset(event: SubmitEvent) {
    event.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      toast.error('Password too short', 'Use at least 6 characters.');
      return;
    }

    loading = true;
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success('Password updated', 'You can now sign in with your new password.');
      await goto(href('login'));
    } catch (error) {
      toast.error('Could not update password', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Reset Password — Unstable SMP</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
  <a href={href('login')} class="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
    <ArrowLeft class="h-4 w-4" /> Back to Login
  </a>

  <div class="card-surface p-6 md:p-8">
    {#if !checked}
      <div class="flex items-center justify-center gap-2 py-8 text-sm text-muted">
        <Loader2 class="h-4 w-4 animate-spin" /> Checking reset link…
      </div>
    {:else if !isRecovery}
      <div class="text-center">
        <h1 class="font-mojangles text-2xl text-foreground">Invalid Reset Link</h1>
        <p class="mt-3 text-sm text-muted">This link is invalid or has expired. Please request a new password reset.</p>
        <a
          href={href('login')}
          class="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
        >
          Back to Login
        </a>
      </div>
    {:else}
      <h1 class="font-mojangles text-2xl text-foreground">Reset Password</h1>
      <p class="mt-2 text-sm text-muted">Enter your new password below.</p>

      <form onsubmit={handleReset} class="mt-6 space-y-4">
        <div>
          <label for="password" class="mb-1.5 block text-xs font-medium text-muted">New Password</label>
          <input
            id="password"
            type="password"
            required
            minlength="6"
            autocomplete="new-password"
            placeholder="••••••••"
            bind:value={password}
            class="field"
          />
        </div>
        <div>
          <label for="confirm-password" class="mb-1.5 block text-xs font-medium text-muted">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            required
            minlength="6"
            autocomplete="new-password"
            placeholder="••••••••"
            bind:value={confirmPassword}
            class="field"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
        >
          {#if loading}
            <Loader2 class="h-4 w-4 animate-spin" />
          {:else}
            <KeyRound class="h-4 w-4" />
          {/if}
          {loading ? 'Updating…' : 'Update Password'}
        </button>
      </form>
    {/if}
  </div>
</div>
