import React from 'react';
import CanteenDashboard from '../../../components/dashboard/CanteenDashboard';

const CanteenPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
            <h1 className="text-3xl font-bold mb-4">Canteen Owner Dashboard</h1>
            <CanteenDashboard />
        </div>
    );
};

export default CanteenPage;