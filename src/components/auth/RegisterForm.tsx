import React, { useState } from 'react';
import { supabase } from '../../lib/supabase/client';

const RegisterForm: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { user, error } = await supabase.auth.signUp({
            email,
            password,
            data: { name },
        });

        if (error) {
            setError(error.message);
        } else {
            // Handle successful registration (e.g., redirect or show a success message)
        }

        setLoading(false);
    };

    return (
        <form onSubmit={handleRegister} className="space-y-4">
            <h2 className="text-2xl font-bold">Register</h2>
            {error && <p className="text-red-500">{error}</p>}
            <div>
                <label htmlFor="name" className="block">Name</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="border rounded p-2 w-full"
                />
            </div>
            <div>
                <label htmlFor="email" className="block">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border rounded p-2 w-full"
                />
            </div>
            <div>
                <label htmlFor="password" className="block">Password</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border rounded p-2 w-full"
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                className={`bg-blue-500 text-white rounded p-2 w-full ${loading ? 'opacity-50' : ''}`}
            >
                {loading ? 'Registering...' : 'Register'}
            </button>
        </form>
    );
};

export default RegisterForm;