/**
 * Server-side auth scaffolding. Wire up Supabase Auth here.
 *
 *   import { createServerClient } from "@supabase/ssr";
 *   import { cookies } from "next/headers";
 *
 *   export function supabase() {
 *     const cookieStore = cookies();
 *     return createServerClient(
 *       process.env.NEXT_PUBLIC_SUPABASE_URL!,
 *       process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
 *       { cookies: { get: (k) => cookieStore.get(k)?.value } },
 *     );
 *   }
 *
 * For MVP we read from the mock user.
 */

import { mockUser } from "@/db/mock";

export async function getCurrentUser() {
  return mockUser;
}
