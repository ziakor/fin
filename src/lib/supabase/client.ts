import {SupabaseClient} from "@supabase/supabase-js";
import {getSupabaseEnv} from "@/lib/supabase/env";
import {createBrowserClient} from "@supabase/ssr";

let client: SupabaseClient | undefined;

export const createSupabaseClientBrowser = (): SupabaseClient => {
    if (client !== undefined) return client;

    const { url, publishableKey } = getSupabaseEnv();

    client = createBrowserClient(
        url, publishableKey, {}
    );

    return client;
}


