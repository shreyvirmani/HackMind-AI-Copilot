"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Bell,
  Search,
  Sparkles,
  Command,
  ChevronDown,
  LogOut,
} from "lucide-react";

import { toast } from "sonner";

import { useAuth } from "@/providers/AuthProvider";
import { signOut } from "@/lib/supabase/auth";

import { getProjects, Project } from "@/services/projects";


export default function Navbar() {

  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [notificationsOpen, setNotificationsOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [projects, setProjects] =
    useState<Project[]>([]);


  const router = useRouter();

  const { user } = useAuth();





  useEffect(() => {

    if (!user) return;


    async function loadProjects() {

      try {

        const data = await getProjects();

        setProjects(data);

      } catch (error) {

        console.error(
          "Failed to load projects",
          error
        );

      }

    }


    loadProjects();


  }, [user]);






  async function handleLogout() {

    try {

      await signOut();

      setProfileOpen(false);

      toast.success(
        "Logged out successfully"
      );

      router.replace("/login");


    } catch (error) {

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






  const filteredProjects =
    projects
      .filter((project) => {

        const query =
          searchQuery.toLowerCase();


        return (

          project.project_title
            ?.toLowerCase()
            .includes(query)

          ||

          project.idea
            ?.toLowerCase()
            .includes(query)

        );

      })
      .slice(0, 5);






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

      <div className="relative flex items-center gap-4">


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


          <input

            value={searchQuery}

            onChange={(e)=>
              setSearchQuery(
                e.target.value
              )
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





        {
          searchQuery &&
          filteredProjects.length > 0 && (

          <div
            className="
              absolute
              top-16
              left-0
              w-[360px]
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-[#0d1117]
              shadow-2xl
            "
          >

            {
              filteredProjects.map(
                (project)=> (

                <button

                  key={project.id}

                  onClick={() => {

                    router.push(
                      `/projects/${project.id}`
                    );

                    setSearchQuery("");

                  }}

                  className="
                    w-full
                    px-4
                    py-3
                    text-left
                    transition
                    hover:bg-white/10
                  "

                >

                  <p
                    className="
                      text-sm
                      font-medium
                      text-white
                    "
                  >
                    {project.project_title}
                  </p>


                  <p
                    className="
                      mt-1
                      truncate
                      text-xs
                      text-zinc-500
                    "
                  >
                    {project.idea}
                  </p>


                </button>

              ))

            }


          </div>

        )}





        <button

          onClick={() =>
            setSearchOpen(!searchOpen)
          }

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








      {/* Right Side */}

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







        {/* Notifications */}

        <div className="relative">

          <button

            onClick={() =>
              setNotificationsOpen(
                !notificationsOpen
              )
            }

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
                shadow-xl
              "
            >

              <h3
                className="
                  font-semibold
                  text-white
                "
              >
                Notifications
              </h3>



              <div
                className="
                  mt-4
                  space-y-3
                "
              >

                <p className="text-sm text-zinc-400">
                  ✓ AI roadmap generated
                </p>


                <p className="text-sm text-zinc-400">
                  ✓ Project analysis completed
                </p>


                <p className="text-sm text-zinc-400">
                  ✓ Pitch deck ready
                </p>


              </div>


            </div>

          )}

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

              {avatar}

            </div>




            <div
              className="
                hidden
                text-left
                sm:block
              "
            >

              <p
                className="
                  text-sm
                  font-medium
                  text-white
                "
              >

                {username}

              </p>



              <p
                className="
                  text-xs
                  text-zinc-500
                "
              >

                {user?.email}

              </p>


            </div>





            <ChevronDown
              size={16}
              className={`
                text-zinc-500
                transition-transform
                ${
                  profileOpen
                  ? "rotate-180"
                  : ""
                }
              `}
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
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-[#0d1117]
                shadow-2xl
              "
            >


              <div
                className="
                  border-b
                  border-white/10
                  p-4
                "
              >

                <p
                  className="
                    font-semibold
                    text-white
                  "
                >
                  {username}
                </p>


                <p
                  className="
                    mt-1
                    text-xs
                    text-zinc-500
                  "
                >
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
                  text-left
                  text-red-400
                  transition
                  hover:bg-red-500/10
                "

              >

                <LogOut size={18}/>

                Logout


              </button>



            </div>

          )}


        </div>



      </div>


    </header>

  );

}