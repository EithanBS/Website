import React from 'react';
import Header from '../components/shared/Header';
import Sidebar from '../components/shared/Sidebar';
import '../styles/globals.css';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col h-screen">
            <Header />
            <div className="flex flex-1">
                <Sidebar />
                <main className="flex-1 p-4">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;