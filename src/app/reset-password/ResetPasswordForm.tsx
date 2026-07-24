"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";


export default function ResetPasswordForm() {

  const router = useRouter();

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);



  async function updatePassword() {

    if (!password.trim()) return;


    setLoading(true);


    const { error } =
      await supabase.auth.updateUser({
        password,
      });


    setLoading(false);



    if (error) {

      alert(error.message);

      return;

    }


    alert("Password updated successfully");

    router.push("/login");

  }



  return (

    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8">


      <h1 className="text-3xl font-bold">
        Reset Password
      </h1>


      <p className="mt-2 text-zinc-400">
        Create a new password for your HackMind account.
      </p>



      <input

        type="password"

        value={password}

        onChange={(e) => setPassword(e.target.value)}

        placeholder="New password"

        className="mt-6 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none"

      />



      <button

        onClick={updatePassword}

        disabled={loading}

        className="mt-5 w-full rounded-xl bg-cyan-500 py-3 font-semibold text-black hover:bg-cyan-400 transition disabled:opacity-50"

      >

        {
          loading
            ? "Updating..."
            : "Update Password"
        }

      </button>


    </div>

  );

}