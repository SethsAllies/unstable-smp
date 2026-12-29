import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const env = import.meta.env;

export const SUPABASE_URL = env.VITE_SUPABASE_URL;
export const SUPABASE_ANON_KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn('[unstable-smp] Supabase public credentials are missing. Copy .env from the repository root.');
}

// Same Lovable Cloud project and publishable key the legacy dashboard uses.
export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});
