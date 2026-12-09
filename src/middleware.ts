import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = (request.headers.get("host") || "").toLowerCase();

  // Subdomain rewriting for Veronicana Holistic Therapies
  if (
    hostname.startsWith("veronicana.") ||
    hostname.startsWith("veronicanaholistictherapies.")
  ) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/veronicana")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/veronicana${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Subdomain rewriting for CYV Coaching
  if (
    hostname.startsWith("cyvcoaching.") ||
    hostname.startsWith("cyv.")
  ) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/cyvcoaching")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/cyvcoaching${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Subdomain rewriting for Shelley Bridgman
  if (
    hostname.startsWith("shelleybridgman.") ||
    hostname.startsWith("shelley.")
  ) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/shelleybridgman")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/shelleybridgman${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Subdomain rewriting for Christian Thornton
  if (
    hostname.startsWith("christianthornton.") ||
    hostname.startsWith("christiandavidthornton.")
  ) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/christianthornton")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/christianthornton${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Subdomain rewriting for Natural Talent
  if (
    hostname.startsWith("natural-talent.") ||
    hostname.startsWith("naturaltalent.")
  ) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/natural-talent")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/natural-talent${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Subdomain rewriting for The 21st Century Leadership Company
  if (
    hostname.startsWith("the21stclc.") ||
    hostname.startsWith("chriswhiteley.")
  ) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/the21stclc")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/the21stclc${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Subdomain rewriting for Think Being
  if (
    hostname.startsWith("thinkbeing.") ||
    hostname.startsWith("think-being.")
  ) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/thinkbeing")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/thinkbeing${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Subdomain rewriting for Adjustering
  if (hostname.startsWith("adjustering.")) {
    if (
      !pathname.startsWith("/_next") &&
      !pathname.startsWith("/assets") &&
      !pathname.startsWith("/api") &&
      !pathname.startsWith("/adjustering")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/adjustering${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Legacy route redirection
  if (pathname === "/INVESTMENT" || pathname === "/Investment") {
    const url = request.nextUrl.clone();
    url.pathname = "/investment";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public assets
     */
    "/((?!_next/static|_next/image|favicon.ico|assets/).*)",
  ],
};
