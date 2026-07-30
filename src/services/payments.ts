import { supabase } from "@/lib/supabase/client";


export async function getPayments(userId:string) {


  const {data,error} =
    await supabase
      .from("payments")
      .select("*")
      .eq(
        "user_id",
        userId
      )
      .order(
        "created_at",
        {
          ascending:false
        }
      );


  if(error){
    throw error;
  }


  return data ?? [];

}