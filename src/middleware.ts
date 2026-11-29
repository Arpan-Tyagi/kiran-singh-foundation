import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    // Allow public access to login page
    if (pathname === "/admin/login") {
      const existingSession =
        request.cookies.get("ksf-admin-session")?.value ||
        request.cookies.get("sb-access-token")?.value ||
        request.cookies.get("supabase-auth-token")?.value;

      if (existingSession) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      const loginResponse = NextResponse.next();
      loginResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
      return loginResponse;
    }

    // Check for authenticated session token
    const authSession =
      request.cookies.get("ksf-admin-session")?.value ||
      request.cookies.get("sb-access-token")?.value ||
      request.cookies.get("supabase-auth-token")?.value;

    if (!authSession) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Set RBAC claim and noindex header for downstream Server Components
    const response = NextResponse.next();
    response.headers.set("x-ksf-rbac-role", authSession === "super_admin" ? "super_admin" : "trustee");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
