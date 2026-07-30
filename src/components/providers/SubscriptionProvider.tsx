"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  SubscriptionStatus,
  getSubscription,
} from "@/services/subscription";

import { useAuth } from "@/providers/AuthProvider";


interface SubscriptionContextType {
  subscription: SubscriptionStatus | null;
  loading: boolean;
  refresh: () => Promise<void>;
}


const SubscriptionContext =
  createContext<SubscriptionContextType>({
    subscription: null,
    loading: true,
    refresh: async () => {},
  });



export function SubscriptionProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const { user } = useAuth();


  const [subscription, setSubscription] =
    useState<SubscriptionStatus | null>(null);


  const [loading, setLoading] =
    useState(true);


  const loadedUser =
    useRef<string | null>(null);



  const refresh = useCallback(async () => {


    if (!user) {

      setSubscription(null);
      setLoading(false);
      loadedUser.current = null;

      return;
    }



    // Prevent duplicate API calls
    if (loadedUser.current === user.id) {
      return;
    }



    try {

      setLoading(true);



      const data =
        await getSubscription();



      const founderEmails = [
        "shreyvirmani1905@gmail.com",
      ];



      const isFounder =
        founderEmails.includes(
          user.email ?? ""
        );



      setSubscription({

        ...data,

        is_pro:
          data.is_pro || isFounder,

      });



      loadedUser.current =
        user.id;



    } catch (error) {


      console.error(
        "Subscription load failed:",
        error
      );


      // prevent infinite loading
      setSubscription(null);


    } finally {


      setLoading(false);


    }


  }, [user]);





  useEffect(() => {


    if (!user) return;


    refresh();


  }, [user, refresh]);





  return (

    <SubscriptionContext.Provider
      value={{
        subscription,
        loading,
        refresh,
      }}
    >

      {children}

    </SubscriptionContext.Provider>

  );

}




export function useSubscription() {

  return useContext(
    SubscriptionContext
  );

}