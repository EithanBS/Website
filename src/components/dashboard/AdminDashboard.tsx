import React from 'react';

const AdminDashboard: React.FC = () => {
    return (
        <div className="flex flex-col h-full p-4 bg-gray-800 text-white">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* User Management Section */}
                <div className="bg-gray-700 p-4 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold">User Management</h2>
                    <p>Manage students and canteen owners.</p>
                    {/* Add user management functionalities here */}
                </div>

                {/* Menu Item Management Section */}
                <div className="bg-gray-700 p-4 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold">Menu Item Management</h2>
                    <p>Add, edit, or delete menu items.</p>
                    {/* Add menu item management functionalities here */}
                </div>

                {/* Transaction Overview Section */}
                <div className="bg-gray-700 p-4 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold">Transaction Overview</h2>
                    <p>View all transactions and order statuses.</p>
                    {/* Add transaction overview functionalities here */}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;