import type { MetadataRoute } from "next";

import { locales, localizedPath } from "@/lib/i18n";
import { routes, siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: locales.map((locale) => localizedPath(locale, routes.privacy)),
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
