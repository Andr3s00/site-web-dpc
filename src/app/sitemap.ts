import type { MetadataRoute } from "next";

import { locales, localizedPath } from "@/lib/i18n";
import { services } from "@/lib/services";
import { routes, siteConfig } from "@/lib/site";
import { getBuildTimestamp } from "@/lib/time";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = await getBuildTimestamp();
  const staticPaths = [
    routes.home,
    routes.services,
    routes.about,
    routes.contact,
    routes.support,
  ];

  return locales.flatMap((locale) => [
    ...staticPaths.map((path) => ({
      url: `${siteConfig.url}${localizedPath(locale, path)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === routes.home ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${siteConfig.url}${localizedPath(
        locale,
        `${routes.services}/${service.slug}`,
      )}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);
}
