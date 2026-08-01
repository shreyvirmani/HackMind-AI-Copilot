import { supabase } from "./client";

export async function signUp(email: string, password: string) {
  return supabase.auth.signUp({
    email,
    password,
  });
}

export async function signIn(email: string, password: string) {
  return supabase.auth.signInWithPassword({
    email,
    password,
  });
}

/**
 * Redirects the browser to Google's OAuth consent screen. On
 * success, Google redirects back to `redirectTo` with an auth code
 * in the URL; the /auth/callback page exchanges that for a session.
 *
 * Requires the Google provider to be enabled in Supabase (Dashboard
 * -> Authentication -> Providers -> Google) with your Client ID/
 * Secret set, and `${origin}/auth/callback` added to both Supabase's
 * "Redirect URLs" allowlist and Google Cloud Console's "Authorized
 * redirect URIs".
 */
export async function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function getSession() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}

export async function getUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}