import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/site-nav";
import { localizedPath, type Locale } from "@/lib/i18n";
import { routes } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bone/95">
      <div className="container-shell flex h-[72px] items-center justify-between gap-6">
        <Logo locale={locale} />

        <div className="flex items-center gap-5">
          <SiteNav locale={locale} />
          <div className="flex items-center gap-3">
            <LocaleSwitcher locale={locale} />
            <ButtonLink
              href={localizedPath(locale, routes.contact)}
              size="sm"
              className="hidden lg:inline-flex"
            >
              {copy.actions.requestSupport}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
