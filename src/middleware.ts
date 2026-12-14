import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, verifySignedAdminToken } from "@/lib/admin-auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    const rawAdminCookie = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const verifiedSession = await verifySignedAdminToken(rawAdminCookie);
    const hasSupabaseSession = Boolean(
      request.cookies.get("sb-access-token")?.value ||
        request.cookies.get("supabase-auth-token")?.value
    );

    if (pathname === "/admin/login") {
      if (verifiedSession || hasSupabaseSession) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      const loginResponse = NextResponse.next();
      loginResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
      return loginResponse;
    }

    if (!verifiedSession && !hasSupabaseSession) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      const redirectRes = NextResponse.redirect(loginUrl);
      if (rawAdminCookie) {
        // Clear forged/expired admin cookie
        redirectRes.cookies.delete(ADMIN_SESSION_COOKIE);
      }
      return redirectRes;
    }

    const response = NextResponse.next();
    response.headers.set(
      "x-ksf-rbac-role",
      verifiedSession?.role === "super_admin" ? "super_admin" : "trustee"
    );
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
