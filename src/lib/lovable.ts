import { createLovableAuth } from '@lovable.dev/cloud-auth-js';
import { supabase } from './supabase';

// Same OAuth broker integration the original dashboard uses for Google / Apple
// sign-in. Email + password stays the primary auth method.
const lovableAuth = createLovableAuth();

type SignInOptions = {
  redirect_uri?: string;
  extraParams?: Record<string, string>;
};

export const lovable = {
  auth: {
    signInWithOAuth: async (provider: 'google' | 'apple' | 'microsoft', opts?: SignInOptions) => {
      const result = await lovableAuth.signInWithOAuth(provider, {
        redirect_uri: opts?.redirect_uri,
        extraParams: {
          ...opts?.extraParams
        }
      });

      if (result.redirected) return result;
      if (result.error) return result;

      try {
        await supabase.auth.setSession(result.tokens);
      } catch (error) {
        return { error: error instanceof Error ? error : new Error(String(error)) };
      }
      return result;
    }
  }
};
