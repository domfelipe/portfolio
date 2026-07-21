import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale } from "./i18n/config";

export function proxy(request: NextRequest) {
  const preferred = request.headers
    .get("accept-language")
    ?.toLowerCase()
    .startsWith("en")
    ? "en"
    : defaultLocale;
  return NextResponse.redirect(new URL(`/${preferred}`, request.url));
}

export const config = {
  matcher: ["/"],
};
