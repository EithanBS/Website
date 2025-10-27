import React from 'react';
import { useOrders } from '../../hooks/useOrders';
import { FoodCard } from '../menu/FoodCard';
import { Notifications } from '../shared/Notifications';

const StudentDashboard: React.FC = () => {
    const { orders, loading } = useOrders();

    return (
        <div className="flex flex-col items-center p-4">
            <h1 className="text-2xl font-bold text-blue-500">Student Dashboard</h1>
            <Notifications />
            <div className="mt-4 w-full max-w-4xl">
                <h2 className="text-xl font-semibold">Your Orders</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <ul className="space-y-4">
                        {orders.map(order => (
                            <li key={order.id}>
                                <FoodCard item={order.items} />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;