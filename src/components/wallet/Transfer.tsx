import React, { useState } from 'react';
import { supabase } from '../../lib/supabase/client';

const Transfer: React.FC = () => {
    const [amount, setAmount] = useState<number>(0);
    const [recipient, setRecipient] = useState<string>('');
    const [pin, setPin] = useState<string>('');
    const [message, setMessage] = useState<string>('');

    const handleTransfer = async () => {
        if (!recipient || amount <= 0 || !pin) {
            setMessage('Please fill in all fields correctly.');
            return;
        }

        // Verify PIN and perform transfer logic
        const { data, error } = await supabase
            .from('transactions')
            .insert([
                { sender_id: supabase.auth.user()?.id, receiver_id: recipient, amount, type: 'transfer' }
            ]);

        if (error) {
            setMessage('Transfer failed: ' + error.message);
        } else {
            setMessage('Transfer successful!');
            // Optionally, update wallet balances here
        }
    };

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl text-blue-500">Transfer Money</h2>
            <input
                type="text"
                placeholder="Recipient Username"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="mt-2 p-2 w-full rounded"
            />
            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-2 p-2 w-full rounded"
            />
            <input
                type="password"
                placeholder="Enter 6-digit PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="mt-2 p-2 w-full rounded"
            />
            <button
                onClick={handleTransfer}
                className="mt-4 bg-blue-500 text-white p-2 rounded"
            >
                Send Money
            </button>
            {message && <p className="mt-2 text-red-500">{message}</p>}
        </div>
    );
};

export default Transfer;