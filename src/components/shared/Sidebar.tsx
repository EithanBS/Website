import React from 'react';
import Link from 'next/link';

const Sidebar: React.FC = () => {
    return (
        <div className="bg-gray-800 text-white w-64 h-full p-4">
            <h2 className="text-xl font-bold mb-4">Canteen System</h2>
            <ul className="space-y-2">
                <li>
                    <Link href="/dashboard/student" className="hover:text-blue-400">Student Dashboard</Link>
                </li>
                <li>
                    <Link href="/dashboard/canteen" className="hover:text-blue-400">Canteen Dashboard</Link>
                </li>
                <li>
                    <Link href="/dashboard/admin" className="hover:text-blue-400">Admin Dashboard</Link>
                </li>
                <li>
                    <Link href="/" className="hover:text-blue-400">Home</Link>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;