import { cn } from "cn";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";

import { NotFoundView } from "@/components/not-found-view";
import { resolveLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

import "./globals.css";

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

// La 404 global se resuelve por request para poder localizarla según la URL.
export const instant = false;

const copy = getDictionary("es");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: copy.metadata.notFoundTitle,
  description: copy.metadata.notFoundDescription,
  robots: {
    index: false,
    follow: false,
  },
};

export default async function GlobalNotFound() {
  const headerList = await headers();
  const locale = resolveLocale(headerList.get("x-site-locale") ?? undefined);
  const localizedCopy = getDictionary(locale);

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
          {localizedCopy.site.skipLink}
        </a>
        <NotFoundView locale={locale} />
      </body>
    </html>
  );
}
