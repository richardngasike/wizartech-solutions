import { createClient } from "@supabase/supabase-js";

// Server-side client. Uses the service role key so API routes can write
// to tables protected by row-level security. Never import this into a
// component that runs in the browser.
export function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error("Supabase environment variables are not configured.");
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}
