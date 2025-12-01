import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = localStorage.get("token")?.value;
  const { pathname } = req.nextUrl;

  // If user is NOT logged in → always send them to login
  if (!token && pathname !== "/auth/v1/login") {
    return NextResponse.redirect(new URL("auth/v1/login", req.url));
  }

  // If user is logged in and tries to access login → send to dashboard
  if (token && pathname.startsWith("/auth/v1/login")) {
    return NextResponse.redirect(new URL("/dashboard/default", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
