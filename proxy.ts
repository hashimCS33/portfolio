import { NextResponse, type NextRequest } from "next/server";

// Keep the original English URLs public. Explicit Arabic paths always take precedence.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const suffix = url.pathname === "/" ? "" : url.pathname;
  if (request.cookies.get("portfolio-lang")?.value === "ar") {
    url.pathname = "/ar" + suffix;
    const response = NextResponse.redirect(url);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  url.pathname = "/en" + suffix;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/", "/projects/:slug"] };
