"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { signUp } from "@/lib/supabase/auth";
import { toast } from "sonner";

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      const { error } = await signUp(email, password);

      if (error) throw error;

      toast.success("Account created!");

      router.replace("/login");
    } catch (err: any) {
      toast.error(err.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07090f] px-6">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0d1117] p-8"
      >
        <h1 className="mb-2 text-3xl font-bold text-white">
          Create Account
        </h1>

        <p className="mb-8 text-zinc-400">
          Join HackMind AI Copilot
        </p>

        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 p-4 text-white outline-none"
        />

        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded-xl border border-white/10 bg-black/30 p-4 text-white outline-none"
        />

        <button
          disabled={loading}
          className="w-full rounded-xl bg-cyan-500 py-4 font-semibold text-white"
        >
          {loading ? "Creating..." : "Create Account"}
        </button>

        <p className="mt-6 text-center text-zinc-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-cyan-400"
          >
            Login
          </Link>
        </p>
      </form>
    </main>
  );
}