import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | undefined;

/** Server-side storage client that bypasses row-level security. Created on first use, so a build needs no keys. */
export function getSupabaseAdmin(): SupabaseClient {
  client ??= createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
  return client;
}

// Storage bucket name for images
export const IMAGES_BUCKET = "portfolio-images";
