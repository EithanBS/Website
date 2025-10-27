"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase/client';
import FoodCard from '../menu/FoodCard';

const CanteenDashboard: React.FC = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .eq('status', 'Processing');

            if (error) {
                console.error('Error fetching orders:', error);
            } else {
                setOrders(data);
            }
            setLoading(false);
        };

        fetchOrders();
    }, []);

    const markOrderAsReady = async (orderId: number) => {
        const { error } = await supabase
            .from('orders')
            .update({ status: 'Ready for Pickup' })
            .eq('id', orderId);

        if (error) {
            console.error('Error updating order status:', error);
        } else {
            setOrders(orders.filter(order => order.id !== orderId));
        }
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
                    {orders.map(order => (
                        <div key={order.id} className="border p-4 rounded-lg">
                            <h3 className="font-semibold">Order #{order.id}</h3>
                            <FoodCard items={order.items} />
                            <button
                                onClick={() => markOrderAsReady(order.id)}
                                className="mt-2 bg-blue-500 text-white py-1 px-3 rounded"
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