"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function completeSignIn() {
      // The Supabase client is configured with detectSessionInUrl:
      // true, so it automatically parses the `code` param from the
      // URL and exchanges it for a session as soon as this page
      // loads and the client initializes. We just need to wait for
      // that to finish, then move on.
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error || !data.session) {
        setError("Sign-in failed. Please try again.");
        setTimeout(() => router.replace("/login"), 2000);
        return;
      }

      router.replace("/dashboard");
    }

    completeSignIn();

    return () => {
      mounted = false;
    };
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07090f] px-6">
      <div className="text-center">
        {error ? (
          <>
            <p className="text-red-400">{error}</p>
            <p className="mt-2 text-sm text-zinc-500">
              Redirecting you back to login...
            </p>
          </>
        ) : (
          <>
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
            <p className="mt-4 text-zinc-400">Signing you in...</p>
          </>
        )}
      </div>
    </main>
  );
}