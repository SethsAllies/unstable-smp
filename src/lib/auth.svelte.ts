import { browser } from '$app/env';
import type { User } from '@supabase/supabase-js';
import { supabase } from './supabase';

/**
 * Supabase session state shared across the app. Admin status is always checked
 * on the server through the `has_role` RPC; the client flag only shapes the UI,
 * and every protected mutation is still enforced by Supabase RLS.
 */
class AuthStore {
  user = $state<User | null>(null);
  isAdmin = $state(false);
  loading = $state(true);

  #started = false;
  #revision = 0;

  start() {
    if (!browser || this.#started) return;
    this.#started = true;

    supabase.auth.onAuthStateChange((_event, session) => {
      this.#applySession(session?.user ?? null);
    });

    supabase.auth.getSession().then(({ data, error }) => {
      this.#applySession(error ? null : (data.session?.user ?? null));
    });
  }

  #applySession(user: User | null) {
    const request = ++this.#revision;
    this.user = user;
    this.isAdmin = false;

    if (!user) {
      this.loading = false;
      return;
    }

    this.loading = true;
    // Leave the auth callback before requesting data: awaiting inside the
    // callback can deadlock the Supabase session lock.
    window.setTimeout(async () => {
      const { data, error } = await supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' });
      if (request !== this.#revision) return;
      this.isAdmin = !error && data === true;
      this.loading = false;
    }, 0);
  }

  async signOut() {
    await supabase.auth.signOut();
  }
}

export const auth = new AuthStore();
