"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase/client";

const useWallet = (userId?: string) => {
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchBalance = async () => {
      if (!userId) {
        setBalance(0);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("app_users")
          .select("wallet_balance")
          .eq("id", userId)
          .single();

        if (error) throw error;
        if (!mounted) return;

        setBalance(data?.wallet_balance ?? 0);
      } catch (err: any) {
        setError(err?.message ?? String(err));
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBalance();

    return () => {
      mounted = false;
    };
  }, [userId]);

  const topUpBalance = async (amount: number) => {
    if (!userId) {
      setError("No userId provided");
      return;
    }

    try {
      const newBalance = balance + amount;
      const { error } = await supabase
        .from("app_users")
        .update({ wallet_balance: newBalance })
        .eq("id", userId);

      if (error) throw error;
      setBalance(newBalance);
    } catch (err: any) {
      setError(err?.message ?? String(err));
    }
  };

  return { balance, loading, error, topUpBalance };
};

export default useWallet;