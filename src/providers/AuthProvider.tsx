"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  User,
  Session,
} from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase/client";


interface AuthContextType {
  user: User | null;
  loading: boolean;
}


const AuthContext =
  createContext<AuthContextType>({
    user: null,
    loading: true,
  });



export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {


  const [user, setUser] =
    useState<User | null>(null);


  const [loading, setLoading] =
    useState(true);





  useEffect(() => {

    let mounted = true;



    async function initialize() {

      try {


        /*
          getSession reads local storage.
          Supabase automatically refreshes
          expired tokens internally.
        */

        const {
          data: {
            session,
          },
          error,
        } =
          await supabase.auth.getSession();



        if (!mounted) return;



        if (error) {

          console.error(
            "Session loading failed:",
            error
          );

          setUser(null);

        } else {

          setUser(
            session?.user ?? null
          );

        }



      } catch(error) {


        console.error(
          "Auth initialization failed:",
          error
        );


        if (mounted) {
          setUser(null);
        }


      } finally {


        if (mounted) {
          setLoading(false);
        }


      }

    }




    initialize();





    const {
      data: {
        subscription,
      },
    } =
      supabase.auth.onAuthStateChange(
        async (
          event,
          session: Session | null
        ) => {


          if (!mounted) return;



          setUser(
            session?.user ?? null
          );


        }
      );





    return () => {

      mounted = false;

      subscription.unsubscribe();

    };


  }, []);






  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

}





export const useAuth = () =>
  useContext(AuthContext);