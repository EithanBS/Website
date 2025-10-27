"use client";
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase/client';

type SupabaseUser = any; // narrow this type if you want

const useAuth = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data?.session?.user ?? null);
      setLoading(false);
    };

    init();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      // v2 returns an object with a subscription you can unsubscribe
      try {
        (authListener as any)?.subscription?.unsubscribe();
      } catch {
        // no-op
      }
    };
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    const u = data?.user ?? null;
    setUser(u);
    setLoading(false);
    return { user: u, error };
  };

  const register = async (email: string, password: string) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({ email, password });
    const u = data?.user ?? null;
    setUser(u);
    setLoading(false);
    return { user: u, error };
  };

  const logout = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setUser(null);
    setLoading(false);
  };

  return { user, loading, login, register, logout };
};

export default useAuth;