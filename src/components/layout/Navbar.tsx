"use client";

import {
  Bell,
  Search,
  Sparkles,
  Command,
  ChevronDown,
} from "lucide-react";

import { useState } from "react";


export default function Navbar() {

  const [searchOpen, setSearchOpen] = useState(false);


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

      {/* Search */}
      <div className="flex items-center gap-4">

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
            transition
            hover:border-white/20
            hover:bg-white/[0.06]
            w-[360px]
          "
        >

          <Search size={18}/>

          <span>
            Search projects, agents...
          </span>


          <div
            className="
              ml-auto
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


        {/* Mobile search */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="
            md:hidden
            rounded-xl
            border
            border-white/10
            p-2
            text-zinc-400
          "
        >
          <Search size={20}/>
        </button>

      </div>



      {/* Right */}
      <div
        className="
          flex
          items-center
          gap-4
        "
      >

        {/* AI Status */}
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



        {/* Notification */}
        <button
          className="
            relative
            rounded-xl
            border
            border-white/10
            bg-white/[0.03]
            p-3
            text-zinc-400
            transition
            hover:bg-white/10
            hover:text-white
          "
        >

          <Bell size={19}/>


          <span
            className="
              absolute
              right-2
              top-2
              h-2
              w-2
              rounded-full
              bg-blue-400
            "
          />

        </button>




        {/* Profile */}
        <button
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
            transition
            hover:bg-white/10
          "
        >

          <div
            className="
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
            S
          </div>


          <div className="hidden text-left sm:block">

            <p className="text-sm font-medium text-white">
              Shrey
            </p>

            <p className="text-xs text-zinc-500">
              Builder
            </p>

          </div>


          <ChevronDown
            size={16}
            className="text-zinc-500"
          />

        </button>


      </div>


    </header>
  );
}