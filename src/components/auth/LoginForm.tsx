"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase/client";

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Supabase v2: use signInWithPassword
    const { data, error: supaError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (supaError) {
      setError(supaError.message);
      return;
    }

    const user = data?.user;
    if (!user) {
      setError("No user returned from Supabase");
      return;
    }

    // fetch role from app_users (adjust table name if you use 'users')
    const { data: profile, error: profileErr } = await supabase
      .from("app_users")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profileErr) {
      console.error("Error fetching profile:", profileErr);
    }

    const role = profile?.role;
    if (role === "admin") {
      router.push("/dashboard/admin");
    } else if (role === "owner") {
      router.push("/dashboard/canteen");
    } else {
      router.push("/dashboard/student");
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <h2 className="text-2xl font-bold">Login</h2>
      {error && <p className="text-red-500">{error}</p>}
      <div>
        <label htmlFor="email" className="block">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2 border rounded"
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
          className="w-full p-2 border rounded"
        />
      </div>
      <button type="submit" className="w-full p-2 bg-blue-500 text-white rounded">Login</button>
    </form>
  );
};

export default LoginForm;