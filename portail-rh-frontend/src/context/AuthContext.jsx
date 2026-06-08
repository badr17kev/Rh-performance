import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = not yet resolved
  const [user, setUser]       = useState(null);

  useEffect(() => {
    // 1. Hydrate from the existing persisted session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session ?? null);
      setUser(session?.user ?? null);

      // ── DIAGNOSTIC: inspect JWT token contents ──
      if (session?.user) {
        console.group("🔍 [AuthContext] Session diagnostique");
        console.log("app_metadata:", JSON.stringify(session.user.app_metadata, null, 2));
        console.log("user_metadata:", JSON.stringify(session.user.user_metadata, null, 2));
        console.log("user.role (top-level):", session.user.role);
        console.log("Full user object:", session.user);
        console.groupEnd();
      }
    });

    // 2. Subscribe to all future auth changes (login, logout, token refresh…)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session ?? null);
        setUser(session?.user ?? null);

        // ── DIAGNOSTIC: log on every auth change ──
        if (session?.user) {
          console.group(`🔍 [AuthContext] onAuthStateChange (${_event})`);
          console.log("app_metadata:", JSON.stringify(session.user.app_metadata, null, 2));
          console.log("user_metadata:", JSON.stringify(session.user.user_metadata, null, 2));
          console.log("user.role (top-level):", session.user.role);
          console.groupEnd();
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    // session & user are set to null by the onAuthStateChange listener above
  };

  return (
    <AuthContext.Provider value={{ session, user, loading: session === undefined, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

/** Convenience hook – throws if used outside <AuthProvider> */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an <AuthProvider>");
  return ctx;
}
