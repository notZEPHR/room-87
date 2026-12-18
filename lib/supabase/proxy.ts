
import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },

                setAll(cookiesToSet) {
                    // Update request cookies so downstream code sees the refreshed session.
                    cookiesToSet.forEach(({ name, value }) => {
                        request.cookies.set(name, value);
                    });

                    // Recreate the response with the updated request.
                    supabaseResponse = NextResponse.next({
                        request,
                    });

                    // Update response cookies so the browser receives the refreshed session.
                    cookiesToSet.forEach(({ name, value, options }) => {
                        supabaseResponse.cookies.set(name, value, options);
                    });
                },
            },
        },
    );

    // Verify the user's authentication claims.
    const {
        data,
        error,
    } = await supabase.auth.getClaims();

    return {
        supabase,
        supabaseResponse,
        claims: error ? null : data?.claims,
    };
}