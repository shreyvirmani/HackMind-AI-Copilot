"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { signIn } from "@/lib/supabase/auth";
import { toast } from "sonner";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import Logo from "@/components/common/Logo";
import BackButton from "@/components/layout/BackButton";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      const { error } = await signIn(email, password);

      if (error) {
        throw error;
      }

      toast.success("Welcome back!");

      router.replace("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[#07090f] px-6">
      <div className="absolute left-6 top-6"><BackButton fallback="/" /></div>
      <div className="mb-8">
        <Logo size="md" href="/" />
      </div>

      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0d1117] p-8"
      >
        <h1 className="mb-2 text-3xl font-bold text-white">Welcome Back</h1>

        <p className="mb-8 text-zinc-400">Login to HackMind AI Copilot</p>

        <GoogleAuthButton />

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-zinc-500">OR</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 p-4 text-white outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded-xl border border-white/10 bg-black/30 p-4 text-white outline-none"
        />

        <button
          disabled={loading}
          className="
            w-full
            rounded-xl
            bg-cyan-500
            py-4
            font-semibold
            text-white
            transition
            hover:bg-cyan-400
            disabled:opacity-50
          "
        >
          {loading ? "Signing In..." : "Login"}
        </button>

        <p className="mt-6 text-center text-zinc-500">
          Don't have an account?{" "}
          <Link href="/signup" className="text-cyan-400 hover:text-cyan-300">
            Sign Up
          </Link>
        </p>
      </form>
    </main>
  );
}
