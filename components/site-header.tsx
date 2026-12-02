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
    <header className="sticky top-0 z-40 border-b border-line-light/60 bg-space/80 backdrop-blur-xl">
      <div className="container-shell flex h-[72px] items-center justify-between gap-3 sm:gap-4 lg:gap-6">
        <Logo locale={locale} className="shrink-0" />

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <SiteNav locale={locale} />

          <div className="flex items-center gap-2.5 sm:gap-3">
            <LocaleSwitcher locale={locale} />

            {/* El CTA del header solo aparece cuando hay espacio de sobra.
                En móvil y tablet vive dentro del menú desplegable. */}
            <div className="hidden xl:block">
              <ButtonLink
                href={localizedPath(locale, routes.support)}
                variant="accent"
                size="sm"
              >
                {copy.actions.requestSupport}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
      <span
        aria-hidden="true"
        className="spatial-scanline energy-flow pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-70"
      />
    </header>
  );
}
