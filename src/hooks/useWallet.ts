import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase/client';

const useWallet = (userId: string) => {
    const [balance, setBalance] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBalance = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('users')
                    .select('wallet_balance')
                    .eq('id', userId)
                    .single();

                if (error) throw error;

                setBalance(data.wallet_balance);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (userId) {
            fetchBalance();
        }
    }, [userId]);

    const topUpBalance = async (amount: number) => {
        try {
            const { error } = await supabase
                .from('users')
                .update({ wallet_balance: balance + amount })
                .eq('id', userId);

            if (error) throw error;

            setBalance(prevBalance => prevBalance + amount);
        } catch (error) {
            setError(error.message);
        }
    };

    return { balance, loading, error, topUpBalance };
};

export default useWallet;