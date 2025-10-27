import React from 'react';

const Balance: React.FC<{ balance: number }> = ({ balance }) => {
    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl text-blue-400">Wallet Balance</h2>
            <p className="text-2xl text-white">${balance.toFixed(2)}</p>
        </div>
    );
};

export default Balance;