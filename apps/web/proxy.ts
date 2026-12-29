import { NextResponse, type NextRequest } from "next/server";
import { getGatewayConfig, verifySessionToken } from "./app/lib/gateway";

const PUBLIC_PATHS = [
  "/access",
  "/robots.txt",
  "/favicon.ico",
  "/icon.png",
  "/logo.png",
];

function isPublicPath(pathname: string): boolean {
  if (
    PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  ) {
    return true;
  }
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/brand/") ||
    /\.(?:svg|png|jpg|jpeg|webp|ico|woff2?|css|js|map)$/i.test(pathname)
  ) {
    return true;
  }
  return false;
}

export async function proxy(request: NextRequest) {
  const config = getGatewayConfig();
  if (!config.enabled) {
    return NextResponse.next();
  }

  const { pathname, search } = request.nextUrl;
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(config.cookieName)?.value;
  const isValid = await verifySessionToken(token, config.signingSecret);
  if (isValid) {
    return NextResponse.next();
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/access";
  loginUrl.search = "";
  const nextTarget = `${pathname}${search}`;
  if (nextTarget && nextTarget !== "/") {
    loginUrl.searchParams.set("next", nextTarget);
  }

  const response = NextResponse.redirect(loginUrl);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
