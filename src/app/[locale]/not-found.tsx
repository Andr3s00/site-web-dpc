import type { Metadata } from "next";

import { NotFoundContent } from "@/components/not-found-content";
import { defaultLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

const copy = getDictionary(defaultLocale).metadata;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: copy.notFoundTitle,
  description: copy.notFoundDescription,
  robots: {
    index: false,
    follow: false,
  },
};

export default function LocaleNotFound() {
  return <NotFoundContent />;
}
