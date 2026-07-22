"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

import {
  User,
  Shield,
  LogOut,
} from "lucide-react";


export default function SettingsPage() {

  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);


  useEffect(() => {

    async function getUser() {

      const {
        data: {
          session
        }
      } = await supabase.auth.getSession();


      if (session?.user) {

        setUser(session.user);

        setName(
          session.user.user_metadata?.full_name ||
          session.user.user_metadata?.name ||
          ""
        );

      }

    }


    getUser();

  }, []);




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



    if (error) {

      console.log(error);

      setSaving(false);

      return;

    }



    setUser(data.user);

    setSaving(false);

  }





  async function handleLogout() {

    await supabase.auth.signOut();

    router.push("/login");

  }





  return (

    <main className="min-h-screen bg-black text-white px-6 py-12">


      <div className="max-w-4xl mx-auto">


        <h1 className="text-4xl font-bold">
          Settings
        </h1>


        <p className="mt-2 text-zinc-400">
          Manage your account and preferences.
        </p>





        {/* Profile Section */}

        <div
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

              {
                name
                  ? name.charAt(0).toUpperCase()
                  : "U"
              }

            </div>



            <div>

              <h2 className="text-xl font-semibold">
                User Profile
              </h2>


              <p className="text-zinc-400">
                Your HackMind account details
              </p>


            </div>


          </div>






          <div className="mt-8 space-y-5">


            <div>

              <label className="text-sm text-zinc-400">
                Display Name
              </label>


              <div className="flex gap-3 mt-2">


                <input

                  value={name}

                  onChange={(e)=>setName(e.target.value)}

                  placeholder="Enter your name"

                  className="
                    flex-1
                    rounded-xl
                    border
                    border-white/10
                    bg-black/30
                    px-4
                    py-3
                    text-white
                    outline-none
                    focus:border-cyan-400
                  "

                />



                <button

                  onClick={updateName}

                  disabled={saving}

                  className="
                    rounded-xl
                    bg-cyan-500
                    px-5
                    font-medium
                    text-black
                    hover:bg-cyan-400
                    transition
                    disabled:opacity-50
                  "

                >

                  {
                    saving
                    ? "Saving..."
                    : "Save"
                  }


                </button>


              </div>


            </div>





            <div className="flex justify-between">


              <span className="text-zinc-400">
                Email
              </span>


              <span>
                {
                  user?.email || "Loading..."
                }
              </span>


            </div>





            <div className="flex justify-between">


              <span className="text-zinc-400">
                Account Created
              </span>


              <span>

                {
                  user?.created_at
                  ?
                  new Date(
                    user.created_at
                  ).toLocaleDateString()
                  :
                  "Loading..."
                }

              </span>


            </div>


          </div>


        </div>







        {/* Security Section */}

        <div
          className="
            mt-6
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-6
          "
        >

          <div className="flex items-center gap-3">


            <Shield size={22}/>


            <div>

              <h2 className="text-xl font-semibold">
                Account Security
              </h2>


              <p className="text-zinc-400">
                Authentication managed by Supabase
              </p>


            </div>


          </div>


        </div>







        {/* Logout Section */}

        <div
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


          <p className="mt-2 text-zinc-400">
            Sign out from your HackMind account.
          </p>




          <button

            onClick={handleLogout}

            className="
              mt-5
              flex
              items-center
              gap-2
              rounded-xl
              bg-red-500
              px-5
              py-3
              font-medium
              hover:bg-red-600
              transition
            "

          >

            <LogOut size={18}/>

            Logout


          </button>


        </div>



      </div>


    </main>

  );

}