import React from 'react';

const TransactionHistory: React.FC = () => {
    // Sample transaction data
    const transactions = [
        { id: 1, type: 'Top-up', amount: 100, date: '2023-10-01' },
        { id: 2, type: 'Transfer', amount: 50, date: '2023-10-02' },
        { id: 3, type: 'Order', amount: 30, date: '2023-10-03' },
    ];

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold text-blue-500">Transaction History</h2>
            <table className="min-w-full mt-4">
                <thead>
                    <tr className="bg-gray-700">
                        <th className="px-4 py-2 text-left text-gray-300">ID</th>
                        <th className="px-4 py-2 text-left text-gray-300">Type</th>
                        <th className="px-4 py-2 text-left text-gray-300">Amount</th>
                        <th className="px-4 py-2 text-left text-gray-300">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map(transaction => (
                        <tr key={transaction.id} className="border-b border-gray-600">
                            <td className="px-4 py-2 text-gray-200">{transaction.id}</td>
                            <td className="px-4 py-2 text-gray-200">{transaction.type}</td>
                            <td className="px-4 py-2 text-gray-200">${transaction.amount}</td>
                            <td className="px-4 py-2 text-gray-200">{transaction.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionHistory;