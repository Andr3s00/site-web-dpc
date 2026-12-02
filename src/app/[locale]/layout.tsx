import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { cn } from "cn";

import {
  isLocale,
  languageAlternates,
  locales,
  localizedUrl,
  openGraphLocales,
  resolveLocale,
} from "@/lib/i18n";
import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);
  const pageTitle = `${siteConfig.name} — ${copy.metadata.rootTitle}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: pageTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description: copy.site.description,
    applicationName: siteConfig.name,
    keywords: [...copy.metadata.keywords],
    alternates: {
      canonical: `/${locale}`,
      languages: languageAlternates("/"),
    },
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      url: localizedUrl(locale, "/", siteConfig.url),
      siteName: siteConfig.name,
      title: pageTitle,
      description: copy.site.description,
      images: [
        {
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: copy.site.description,
      images: [`${siteConfig.url}/twitter-image`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: brand.space,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={cn(geistSans.variable, geistMono.variable, "h-full")}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-night focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-bone"
        >
          {getDictionary(locale).site.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
