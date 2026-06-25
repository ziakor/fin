import {SupabaseClient} from "@supabase/supabase-js";
import {getSupabaseEnv} from "@/lib/supabase/env";

export const createSupabaseServer = () => {
  const { url , publishableKey } = getSupabaseEnv()

    return "fake"

    // implement later for ssr components
}