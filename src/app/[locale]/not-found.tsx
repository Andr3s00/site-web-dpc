import type { Metadata } from "next";

import { NotFoundContent } from "@/components/not-found-content";
import { defaultLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Página no encontrada",
  description: "La página que buscas no existe o cambió de ubicación.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LocaleNotFound() {
  return <NotFoundContent locale={defaultLocale} />;
}
