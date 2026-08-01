"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Bell,
  Search,
  Sparkles,
  Command,
  ChevronDown,
  LogOut,
  Crown,
  Menu,
} from "lucide-react";

import { toast } from "sonner";

import { useAuth } from "@/providers/AuthProvider";
import { signOut } from "@/lib/supabase/auth";

import { useSubscription } from "@/hooks/useSubscription";
import PremiumBadge from "@/components/billing/PremiumBadge";


interface NavbarProps {
  onMenuClick?: () => void;
}


export default function Navbar({
  onMenuClick,
}: NavbarProps) {

  const [profileOpen, setProfileOpen] =
    useState(false);

  const [notificationsOpen, setNotificationsOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");


  const router = useRouter();


  const { user } = useAuth();

  const { subscription } = useSubscription();




  async function handleLogout() {

    try {

      await signOut();

      setProfileOpen(false);

      toast.success(
        "Logged out successfully"
      );

      router.replace("/login");


    } catch(error){

      console.error(error);

      toast.error(
        "Logout failed."
      );

    }

  }




  const username =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Guest";


  const avatar =
    username.charAt(0).toUpperCase();




  return (

    <header
      className="
        sticky
        top-0
        z-30
        flex
        h-20
        items-center
        justify-between
        border-b
        border-white/10
        bg-black/40
        px-8
        backdrop-blur-xl
      "
    >


      {/* Search + Mobile Menu */}

      <div className="relative flex items-center gap-4">

        {/* Mobile Sidebar Button */}

        <button
          onClick={onMenuClick}
          className="
            flex
            lg:hidden
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-white/10
            bg-white/5
            text-white
            hover:bg-white/10
          "
        >
          <Menu size={20} />
        </button>


        {/* Search */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-3
            rounded-2xl
            border
            border-white/10
            bg-white/[0.04]
            px-4
            py-2.5
            text-sm
            text-zinc-400
            w-[360px]
          "
        >

          <Search size={18}/>


          <input
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
            placeholder="Search projects, agents..."
            className="
              flex-1
              bg-transparent
              outline-none
              text-white
              placeholder:text-zinc-500
            "
          />


          <div
            className="
              flex
              items-center
              gap-1
              rounded-lg
              bg-white/10
              px-2
              py-1
              text-xs
            "
          >
            <Command size={12}/>
            K
          </div>

        </div>

      </div>





      {/* Right Side */}

      <div
        className="
          flex
          items-center
          gap-4
        "
      >


        <PremiumBadge />



        <div
          className="
            hidden
            sm:flex
            items-center
            gap-2
            rounded-full
            border
            border-cyan-400/20
            bg-cyan-400/5
            px-4
            py-2
          "
        >

          <Sparkles
            size={16}
            className="text-cyan-400"
          />

          <span
            className="
              text-sm
              text-cyan-300
            "
          >
            Copilot Online
          </span>

        </div>





        {/* Notifications */}

        <div className="relative">

          <button

            onClick={() =>
              setNotificationsOpen(
                !notificationsOpen
              )
            }

            className="
              rounded-xl
              border
              border-white/10
              bg-white/[0.03]
              p-3
              text-zinc-400
              hover:bg-white/10
            "

          >

            <Bell size={19}/>

          </button>


          {
            notificationsOpen && (

              <div
                className="
                  absolute
                  right-0
                  mt-3
                  w-72
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#0d1117]
                  p-4
                "
              >

                <h3 className="font-semibold text-white">
                  Notifications
                </h3>

                <p className="mt-3 text-sm text-zinc-400">
                  ✓ AI roadmap generated
                </p>

                <p className="mt-2 text-sm text-zinc-400">
                  ✓ Project analysis completed
                </p>

              </div>

            )
          }

        </div>






        {/* Profile */}

        <div className="relative">


          <button

            onClick={() =>
              setProfileOpen(
                !profileOpen
              )
            }

            className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-white/10
              bg-white/[0.03]
              px-3
              py-2
            "

          >

            <div
              className="
                relative
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-br
                from-blue-500
                via-purple-500
                to-cyan-400
                font-bold
                text-white
              "
            >

              {avatar}


              {
                subscription?.is_pro && (

                  <div
                    className="
                      absolute
                      -right-1
                      -top-1
                      flex
                      h-4
                      w-4
                      items-center
                      justify-center
                      rounded-full
                      bg-yellow-400
                    "
                  >

                    <Crown
                      size={9}
                      className="text-black"
                    />

                  </div>

                )
              }


            </div>



            <div className="hidden sm:block text-left">

              <p className="text-sm font-medium text-white">
                {username}
              </p>


              <p className="text-xs text-zinc-500">
                {user?.email}
              </p>


            </div>



            <ChevronDown
              size={16}
              className="
                text-zinc-500
              "
            />


          </button>





          {
            profileOpen && (

              <div
                className="
                  absolute
                  right-0
                  mt-3
                  w-64
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#0d1117]
                  shadow-xl
                "
              >

                <div className="p-4 border-b border-white/10">

                  <p className="font-semibold text-white">
                    {username}
                  </p>


                  <p className="text-xs text-zinc-500 mt-1">
                    {user?.email}
                  </p>

                </div>


                <button

                  onClick={handleLogout}

                  className="
                    flex
                    w-full
                    items-center
                    gap-3
                    px-4
                    py-4
                    text-red-400
                  "

                >

                  <LogOut size={18}/>

                  Logout

                </button>


              </div>

            )
          }


        </div>


      </div>


    </header>

  );

}