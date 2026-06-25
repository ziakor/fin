type SupabaseEnv = {
    url: string;
    publishableKey: string;
};

export const getSupabaseEnv = (): SupabaseEnv => {
    const url = process.env['NEXT_PUBLIC_SUPABASE_URL'];
    const publishableKey = process.env['NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY'];

    if (url === undefined || publishableKey === undefined) {
        throw new Error(
            'Missing env vars NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
        );
    }

    return { url, publishableKey };
};