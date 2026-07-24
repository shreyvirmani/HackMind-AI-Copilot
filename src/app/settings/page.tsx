"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

import {
  Shield,
  LogOut,
  KeyRound,
  Monitor,
  Mail,
  User,
  RefreshCcw,
} from "lucide-react";



export default function SettingsPage() {


  const router = useRouter();


  const [user, setUser] = useState<any>(null);

  const [name, setName] = useState("");

  const [saving, setSaving] = useState(false);

  const [password, setPassword] = useState("");

  const [resetLoading, setResetLoading] = useState(false);

  const [session, setSession] = useState<any>(null);




  useEffect(() => {

    loadUser();

  }, []);





  async function loadUser() {


    const {
      data
    } = await supabase.auth.getSession();



    if (data.session) {

      setSession(data.session);

      const currentUser =
        data.session.user;


      setUser(currentUser);


      setName(
        currentUser.user_metadata?.full_name ||
        currentUser.email?.split("@")[0] ||
        ""
      );

    }

  }





  async function updateName() {


    if (!name.trim()) return;


    setSaving(true);



    const {
      data,
      error
    } = await supabase.auth.updateUser({

      data: {
        full_name: name,
      },

    });



    if (!error) {

      setUser(data.user);

    }


    setSaving(false);

  }





  async function changePassword() {


    if (!password.trim()) return;


    const {
      error
    } = await supabase.auth.updateUser({

      password,

    });



    if (!error) {

      setPassword("");

      alert(
        "Password updated successfully"
      );

    }


    else {

      alert(
        error.message
      );

    }

  }





  async function sendResetEmail() {


    if (!user?.email) return;


    setResetLoading(true);



    const {
      error
    } =
      await supabase.auth.resetPasswordForEmail(
        user.email,
        {
          redirectTo:
            `${window.location.origin}/reset-password`,
        }
      );



    setResetLoading(false);



    if (!error) {

      alert(
        "Password reset email sent"
      );

    }

    else {

      alert(
        error.message
      );

    }

  }







  async function logoutCurrent() {

    await supabase.auth.signOut();

    router.push("/login");

  }





  async function logoutAllSessions() {


    await supabase.auth.signOut({
      scope: "global",
    });


    router.push("/login");

  }






  return (

    <main
      className="
        min-h-screen
        bg-black
        text-white
        px-6
        py-12
      "
    >


      <div className="max-w-4xl mx-auto">



        <h1 className="text-4xl font-bold">
          Settings
        </h1>


        <p className="mt-2 text-zinc-400">
          Manage your HackMind account and security.
        </p>







        {/* Profile */}


        <section
          className="
            mt-10
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-6
          "
        >


          <div className="flex items-center gap-4">


            <div
              className="
                h-14
                w-14
                rounded-full
                bg-gradient-to-br
                from-blue-500
                to-purple-500
                flex
                items-center
                justify-center
                text-xl
                font-bold
              "
            >

              {name.charAt(0).toUpperCase() || "U"}

            </div>


            <div>

              <h2 className="text-xl font-semibold">
                Profile
              </h2>

              <p className="text-zinc-400">
                Manage your personal information
              </p>

            </div>


          </div>





          <div className="mt-8 space-y-5">


            <input

              value={name}

              onChange={(e)=>setName(e.target.value)}

              className="
                w-full
                rounded-xl
                border
                border-white/10
                bg-black/30
                px-4
                py-3
                outline-none
              "

              placeholder="Display name"

            />



            <button

              onClick={updateName}

              disabled={saving}

              className="
                rounded-xl
                bg-cyan-500
                px-5
                py-3
                text-black
              "

            >

              {
                saving
                ? "Saving..."
                : "Save Profile"
              }

            </button>





            <div className="flex justify-between">

              <span className="text-zinc-400">
                Email
              </span>

              <span>
                {user?.email}
              </span>

            </div>


          </div>


        </section>









        {/* Security */}


        <section
          className="
            mt-6
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-6
          "
        >


          <div className="flex gap-3 items-center">

            <Shield />

            <h2 className="text-xl font-semibold">
              Security
            </h2>

          </div>





          <div className="mt-6 space-y-4">



            <input

              type="password"

              value={password}

              onChange={(e)=>setPassword(e.target.value)}

              placeholder="New password"

              className="
                w-full
                rounded-xl
                border
                border-white/10
                bg-black/30
                px-4
                py-3
              "

            />



            <button

              onClick={changePassword}

              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-white
                px-5
                py-3
                text-black
              "

            >

              <KeyRound size={18}/>

              Update Password

            </button>






            <button

              onClick={sendResetEmail}

              className="
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-white/10
                px-5
                py-3
              "

            >

              <Mail size={18}/>

              {
                resetLoading
                ? "Sending..."
                : "Send Reset Email"
              }


            </button>


          </div>



        </section>









        {/* Active Sessions */}


        <section
          className="
            mt-6
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-6
          "
        >


          <div className="flex gap-3 items-center">


            <Monitor />

            <h2 className="text-xl font-semibold">
              Active Session
            </h2>


          </div>




          <div className="mt-5 space-y-3 text-zinc-300">


            <p>
              Provider:
              {" "}
              {user?.app_metadata?.provider || "Email"}
            </p>


            <p>
              Last Sign In:
              {" "}
              {
                user?.last_sign_in_at
                ?
                new Date(
                  user.last_sign_in_at
                ).toLocaleString()
                :
                "Unknown"
              }
            </p>


          </div>





          <button

            onClick={logoutAllSessions}

            className="
              mt-6
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-red-500/30
              bg-red-500/10
              px-5
              py-3
              text-red-400
            "

          >

            <RefreshCcw size={18}/>

            Logout All Devices

          </button>


        </section>








        {/* Logout */}


        <section
          className="
            mt-6
            rounded-2xl
            border
            border-red-500/20
            bg-red-500/5
            p-6
          "
        >


          <h2 className="text-xl font-semibold">
            Logout
          </h2>



          <button

            onClick={logoutCurrent}

            className="
              mt-5
              flex
              items-center
              gap-2
              rounded-xl
              bg-red-500
              px-5
              py-3
            "

          >

            <LogOut size={18}/>

            Logout

          </button>



        </section>




      </div>


    </main>

  );

}