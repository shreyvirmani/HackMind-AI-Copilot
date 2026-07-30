import { createClient } from "@supabase/supabase-js";


const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL;


const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;



if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase environment variables"
  );
}



export const supabase = createClient(
  supabaseUrl,
  supabaseKey,
  {
    auth: {

      // Keep user session between reloads
      persistSession: true,


      // Automatically refresh expired tokens
      autoRefreshToken: true,


      // Detect auth changes from tabs/windows
      detectSessionInUrl: true,


      // Reduces refresh race conditions
      flowType: "pkce",

    },

    global: {

      headers: {
        "x-application-name":
          "hackmind-ai-copilot",
      },

    },

  }
);