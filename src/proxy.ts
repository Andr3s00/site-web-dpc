import { NextResponse, type NextRequest } from "next/server";

import { isLocale } from "@/lib/i18n";

const generatedImageRoutes = new Set(["opengraph-image", "twitter-image"]);

/**
 * Expone el idioma de la ruta a la 404 global y normaliza las rutas sin prefijo
 * de idioma para que también muestren una 404 localizada.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment] = pathname.split("/");
  const locale = firstSegment && isLocale(firstSegment) ? firstSegment : "es";
  const requestHeaders = new Headers(request.headers);

  requestHeaders.set("x-site-locale", locale);

  const needsLocalePrefix =
    Boolean(firstSegment) &&
    !isLocale(firstSegment) &&
    !generatedImageRoutes.has(firstSegment);

  if (needsLocalePrefix) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname}`;

    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
