"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase/client";
import FoodCard from "../menu/FoodCard";

const CanteenDashboard: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("orders")
        .select("id, items, total_price, status, created_at")
        .eq("status", "processing"); // match DB enum value

      if (error) {
        console.error("Error fetching orders:", error);
      } else {
        setOrders(data ?? []);
      }
      setLoading(false);
    };

    fetchOrders();
  }, []);

  const markOrderAsReady = async (orderId: string) => {
    const { data, error } = await supabase
      .from("orders")
      .update({ status: "ready_for_pickup" }) // match DB enum value
      .eq("id", orderId)
      .select();

    if (error) {
      console.error("Error updating order status:", error);
      return;
    }

    // remove/update local list
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Canteen Dashboard</h1>
      <h2 className="text-xl mb-2">Incoming Orders</h2>

      {orders.length === 0 ? (
        <p>No incoming orders.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {orders.map((order) => (
            <div key={order.id} className="border p-4 rounded-lg bg-white/5">
              <h3 className="font-semibold">Order #{order.id}</h3>
              <p className="text-sm text-gray-300">
                Total: Rp {order.total_price}
              </p>

              {/* render each food item using FoodCard */}
              <div className="mt-2 space-y-2">
                {Array.isArray(order.items) && order.items.length > 0 ? (
                  order.items.map((it: any, idx: number) => (
                    <FoodCard key={it.menu_item_id ?? idx} item={it} />
                  ))
                ) : (
                  <p className="text-xs text-gray-400">No items</p>
                )}
              </div>

              <button
                onClick={() => markOrderAsReady(order.id)}
                className="mt-3 bg-blue-500 text-white py-1 px-3 rounded"
              >
                Mark as Ready
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CanteenDashboard;