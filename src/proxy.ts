import { NextResponse, type NextRequest } from "next/server";
import { localeCookie, pickLocale } from "@/lib/i18n";

/** Only "/" needs a decision; every other URL already carries its locale. */
export function proxy(request: NextRequest) {
  const locale = pickLocale(
    request.headers.get("accept-language"),
    request.cookies.get(localeCookie)?.value,
  );
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = { matcher: ["/"] };
