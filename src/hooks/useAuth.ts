import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let revision = 0;
    const applySession = (currentUser: User | null) => {
      const request = ++revision;
      setUser(currentUser);
      setIsAdmin(false);
      if (!currentUser) { setLoading(false); return; }
      setLoading(true);
      // Leave the auth callback before requesting data: awaiting it there can
      // deadlock the client's session lock and leave admin pages loading forever.
      window.setTimeout(async () => {
        const { data, error } = await supabase.rpc("has_role", { _user_id: currentUser.id, _role: "admin" });
        if (active && request === revision) {
          setIsAdmin(!error && data === true);
          setLoading(false);
        }
      }, 0);
    };
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      applySession(session?.user ?? null);
    });
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (active) applySession(error ? null : session?.user ?? null);
    });

    return () => { active = false; revision++; subscription.unsubscribe(); };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return { user, isAdmin, loading, signOut };
}
