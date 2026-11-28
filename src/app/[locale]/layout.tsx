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
import { siteConfig } from "@/lib/site";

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

const pageTitle = `${siteConfig.name} — Soporte y soluciones tecnológicas`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: pageTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    keywords: [
      "soporte técnico",
      "mantenimiento de computadores",
      "reparación de portátiles",
      "optimización de equipos",
      "redes y conectividad",
      "Doctor de Computadores",
    ],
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
      description: siteConfig.description,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: siteConfig.description,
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
  themeColor: "#07172B",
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
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
