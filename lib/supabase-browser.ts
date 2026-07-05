import { createBrowserClient } from "@supabase/ssr";

// True when the public Supabase env vars were present at build time.
// Always-mounted components (e.g. the header's UserMenu) must check this
// before calling createClient(): an uncaught constructor throw during
// hydration replaces the ENTIRE page with Next's error boundary.
export const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
