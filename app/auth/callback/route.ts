import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/account";
  if (code) {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        const destination = next.startsWith("/") && !next.startsWith("//") ? next : "/account";
        return NextResponse.redirect(new URL(destination, url.origin));
      }
    }
  }
  return NextResponse.redirect(new URL("/login?message=confirmation-failed", url.origin));
}
