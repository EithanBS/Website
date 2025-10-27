"use client";
import React, { useState } from "react";
import { supabase } from "../../lib/supabase/client";

const Transfer: React.FC = () => {
  const [amount, setAmount] = useState<number | "">("");
  const [recipient, setRecipient] = useState<string>("");
  const [pin, setPin] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleTransfer = async () => {
    setMessage("");
    if (!recipient || !amount || Number(amount) <= 0 || !pin) {
      setMessage("Please fill in all fields correctly.");
      return;
    }
    if (!/^\d{6}$/.test(pin)) {
      setMessage("PIN must be 6 digits.");
      return;
    }

    try {
      // get current user
      const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
      if (sessionErr) throw sessionErr;
      const user = sessionData?.session?.user;
      if (!user) {
        setMessage("Not authenticated.");
        return;
      }

      // call Postgres function transfer_funds (defined in your DB SQL)
      const { data, error } = await supabase.rpc("transfer_funds", {
        p_sender: user.id,
        p_receiver_username: recipient,
        p_amount: Number(amount),
        p_pin: pin,
      });

      if (error) {
        setMessage("Transfer failed: " + error.message);
        return;
      }

      setMessage("Transfer successful.");
      // optionally refresh UI / balances here
    } catch (err: any) {
      setMessage("Transfer failed: " + (err?.message ?? String(err)));
    }
  };

  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-xl text-blue-500">Transfer Money</h2>

      <input
        type="text"
        placeholder="Recipient username"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
        className="mt-2 p-2 w-full rounded bg-gray-700 text-white"
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount === "" ? "" : amount}
        onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
        className="mt-2 p-2 w-full rounded bg-gray-700 text-white"
      />

      <input
        type="password"
        placeholder="6-digit PIN"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        className="mt-2 p-2 w-full rounded bg-gray-700 text-white"
      />

      <button onClick={handleTransfer} className="mt-4 bg-blue-500 text-white p-2 rounded w-full">
        Send Money
      </button>

      {message && <p className="mt-2 text-sm">{message}</p>}
    </div>
  );
};

export default Transfer;