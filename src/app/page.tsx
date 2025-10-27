Sure, here's the contents for the file /school-canteen-system/school-canteen-system/src/app/page.tsx:

import React from 'react';
import Header from '../components/shared/Header';
import Sidebar from '../components/shared/Sidebar';

const HomePage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <div className="flex flex-1">
                <Sidebar />
                <main className="flex-1 p-4">
                    <h1 className="text-4xl font-bold text-center">Welcome to the School Canteen Ordering System</h1>
                    <p className="mt-4 text-center">Log in or register to start ordering your favorite meals!</p>
                </main>
            </div>
        </div>
    );
};

export default HomePage;