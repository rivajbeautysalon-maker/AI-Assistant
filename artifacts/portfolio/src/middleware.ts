import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const JWT_SECRET = process.env.SESSION_SECRET || "fallback-secret-change-in-production";
const COOKIE_NAME = "portfolio_auth";

function base64urlDecode(str: string): string {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/").padEnd(str.length + (4 - (str.length % 4)) % 4, "=");
  try {
    return atob(padded);
  } catch {
    return "";
  }
}

function isTokenValid(token: string): boolean {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const payload = JSON.parse(base64urlDecode(parts[1]));
    if (!payload.userId || !payload.email) return false;
    if (payload.exp && Date.now() / 1000 > payload.exp) return false;
    return true;
  } catch {
    return false;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPath = pathname.startsWith("/admin");
  const isLoginPath = pathname === "/admin/login" || pathname === "/admin/login/";

  if (isAdminPath && !isLoginPath) {
    const token = request.cookies.get(COOKIE_NAME)?.value;
    if (!token || !isTokenValid(token)) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (isLoginPath) {
    const token = request.cookies.get(COOKIE_NAME)?.value;
    if (token && isTokenValid(token)) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
