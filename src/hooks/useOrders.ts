"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase/client";

export const useOrders = (userId?: string) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      let q = supabase.from("orders").select("*").order("created_at", { ascending: false });
      if (userId) q = q.eq("user_id", userId);
      const { data } = await q;
      if (!mounted) return;
      setOrders(data ?? []);
      setLoading(false);
    };
    load();
    return () => {
      mounted = false;
    };
  }, [userId]);

  return { orders, loading };
};