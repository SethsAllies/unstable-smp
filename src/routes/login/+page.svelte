<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { ArrowLeft, KeyRound, Loader2, LogIn, LogOut, ShieldCheck, UserPlus } from 'lucide-svelte';
  import { auth } from '#lib/auth.svelte.js';
  import { lovable } from '#lib/lovable.js';
  import { supabase } from '#lib/supabase.js';
  import { href } from '#lib/nav.js';
  import { toast } from '#lib/toast.svelte.js';

  let email = $state('');
  let password = $state('');
  let mode = $state<'signin' | 'signup' | 'forgot'>('signin');
  let loading = $state(false);
  let oauthLoading = $state<'google' | 'apple' | null>(null);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    loading = true;

    try {
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}${href('reset-password')}`
        });
        if (error) throw error;
        toast.success('Check your email', 'We sent you a password reset link.');
        mode = 'signin';
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}${href('')}` }
        });
        if (error) throw error;
        toast.success('Check your email', 'We sent you a verification link to confirm your account.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success('Signed in');
        await goto(href('admin'));
      }
    } catch (error) {
      toast.error('Sign in failed', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      loading = false;
    }
  }

  async function handleOAuth(provider: 'google' | 'apple') {
    oauthLoading = provider;
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: `${window.location.origin}${href('')}`
      });
      if (result.error) {
        toast.error('Sign in failed', String(result.error));
      } else if (!result.redirected) {
        await goto(href(''));
      }
    } catch (error) {
      toast.error('Sign in failed', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      oauthLoading = null;
    }
  }

  async function signOut() {
    await auth.signOut();
    toast.show('Signed out');
  }
</script>

<svelte:head>
  <title>Sign In — Unstable SMP</title>
  <meta name="description" content="Sign in to vote in community polls, submit fan art, and manage Unstable SMP content." />
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
  <a href={href('')} class="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
    <ArrowLeft class="h-4 w-4" /> Back to Dashboard
  </a>

  <div class="card-surface p-6 md:p-8">
    {#if auth.user}
      <div class="text-center">
        <ShieldCheck class="mx-auto mb-3 h-10 w-10 text-primary" />
        <h1 class="font-mojangles text-2xl text-foreground">Signed in</h1>
        <p class="mt-2 text-sm text-muted">{auth.user.email}</p>
        <p class="mt-1 text-xs text-muted">
          {auth.isAdmin ? 'Administrator access is active.' : 'You are signed in to vote in polls and submit fan art.'}
        </p>
        <div class="mt-6 grid gap-3">
          {#if auth.isAdmin}
            <a
              href={href('admin')}
              class="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
            >
              <ShieldCheck class="h-4 w-4" /> Open Admin Panel
            </a>
          {/if}
          <button
            type="button"
            onclick={signOut}
            class="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-2/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
          >
            <LogOut class="h-4 w-4" /> Sign Out
          </button>
        </div>
      </div>
    {:else}
      <h1 class="font-mojangles text-2xl text-foreground">
        {mode === 'forgot' ? 'Reset Password' : mode === 'signup' ? 'Create Account' : 'Sign In'}
      </h1>
      <p class="mt-2 text-sm leading-6 text-muted">
        {mode === 'forgot'
          ? 'Enter your email and we will send you a reset link.'
          : mode === 'signup'
            ? 'Create an account to vote in polls and join the community.'
            : 'Sign in to vote in polls or manage content.'}
      </p>

      <form onsubmit={handleSubmit} class="mt-6 space-y-4">
        <div>
          <label for="email" class="mb-1.5 block text-xs font-medium text-muted">Email</label>
          <input
            id="email"
            type="email"
            required
            autocomplete="email"
            placeholder="admin@example.com"
            bind:value={email}
            class="field"
          />
        </div>

        {#if mode !== 'forgot'}
          <div>
            <div class="mb-1.5 flex items-center justify-between">
              <label for="password" class="block text-xs font-medium text-muted">Password</label>
              {#if mode === 'signin'}
                <button type="button" onclick={() => (mode = 'forgot')} class="text-xs text-primary link-underline">
                  Forgot password?
                </button>
              {/if}
            </div>
            <input
              id="password"
              type="password"
              required
              minlength="6"
              autocomplete={mode === 'signup' ? 'new-password' : 'current-password'}
              placeholder="••••••••"
              bind:value={password}
              class="field"
            />
          </div>
        {/if}

        <button
          type="submit"
          disabled={loading}
          class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
        >
          {#if loading}
            <Loader2 class="h-4 w-4 animate-spin" />
          {:else if mode === 'forgot'}
            <KeyRound class="h-4 w-4" />
          {:else if mode === 'signup'}
            <UserPlus class="h-4 w-4" />
          {:else}
            <LogIn class="h-4 w-4" />
          {/if}
          {mode === 'forgot' ? 'Send Reset Link' : mode === 'signup' ? 'Sign Up' : 'Sign In'}
        </button>
      </form>

      {#if mode === 'forgot'}
        <button
          type="button"
          onclick={() => (mode = 'signin')}
          class="mt-4 w-full text-center text-sm text-muted transition-colors hover:text-foreground"
        >
          Back to Sign In
        </button>
      {:else}
        <div class="relative my-6 flex items-center">
          <span class="h-px flex-1 bg-border"></span>
          <span class="px-3 text-[10px] uppercase tracking-wider text-muted">Or continue with</span>
          <span class="h-px flex-1 bg-border"></span>
        </div>

        <div class="grid gap-3">
          <button
            type="button"
            onclick={() => handleOAuth('google')}
            disabled={oauthLoading !== null}
            class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-2/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 disabled:opacity-60"
          >
            {#if oauthLoading === 'google'}
              <Loader2 class="h-4 w-4 animate-spin" />
            {:else}
              <svg class="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            {/if}
            {oauthLoading === 'google' ? 'Signing in…' : 'Sign in with Google'}
          </button>

          <button
            type="button"
            onclick={() => handleOAuth('apple')}
            disabled={oauthLoading !== null}
            class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-2/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 disabled:opacity-60"
          >
            {#if oauthLoading === 'apple'}
              <Loader2 class="h-4 w-4 animate-spin" />
            {:else}
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
            {/if}
            {oauthLoading === 'apple' ? 'Signing in…' : 'Sign in with Apple'}
          </button>
        </div>

        <button
          type="button"
          onclick={() => (mode = mode === 'signup' ? 'signin' : 'signup')}
          class="mt-5 w-full text-center text-sm text-muted transition-colors hover:text-foreground"
        >
          {mode === 'signup' ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
        </button>
      {/if}
    {/if}
  </div>
</div>
