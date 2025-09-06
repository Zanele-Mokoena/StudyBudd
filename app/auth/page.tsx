"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function SignInPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        // Remove or update the line where 'data' is assigned but never used
        // For example, if you had:
        // const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        // and only use 'error', update to:
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        setLoading(false);
        if (error) {
            setError(error.message);
        } else if (data.user) {
            router.push("/role-select");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-6">Sign In</h1>
            <form onSubmit={handleLogin} className="flex flex-col gap-4 w-80">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="p-2 border rounded"
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="p-2 border rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white py-2 rounded disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>
                {error && <div className="text-red-500 text-sm">{error}</div>}
            </form>
            <div className="mt-4 flex flex-col gap-2 w-80">
                <button
                    type="button"
                    className="bg-red-500 text-white py-2 rounded"
                    onClick={async () => {
                        setLoading(true);
                        setError(null);
                        const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
                        setLoading(false);
                        if (error) setError(error.message);
                    }}
                >Sign in with Google</button>
                <button className="bg-green-500 text-white py-2 rounded">Sign in with Wallet</button>
            </div>
        </div>
    );
}