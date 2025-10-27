import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-gray-900 text-white p-4 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-bold">School Canteen</h1>
                <nav>
                    <ul className="flex space-x-4">
                        <li><a href="/" className="hover:text-blue-400">Home</a></li>
                        <li><a href="/login" className="hover:text-blue-400">Login</a></li>
                        <li><a href="/register" className="hover:text-blue-400">Register</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;