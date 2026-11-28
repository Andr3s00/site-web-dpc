import type { Metadata } from "next";

import {
  languageAlternates,
  localizedPath,
  localizedUrl,
  openGraphLocales,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export function pageMetadata({
  locale,
  title,
  description,
  path,
  type = "website",
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      type,
      locale: openGraphLocales[locale],
      url: localizedUrl(locale, path, siteConfig.url),
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [
        {
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${title} | ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [`${siteConfig.url}/twitter-image`],
    },
  };
}
