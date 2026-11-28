import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { localizedPath, type Locale } from "@/lib/i18n";
import { routes } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

/** Vista 404 compartida por las rutas con idioma y por la 404 global. */
export function NotFoundView({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale);
  const labels = copy.common;

  return (
    <main id="contenido">
      <PageHero
        eyebrow={copy.notFound.eyebrow}
        title={copy.notFound.title}
        description={copy.notFound.description}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={localizedPath(locale, routes.home)} size="lg">
            {copy.actions.backHome}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            href={localizedPath(locale, routes.services)}
            variant="outline"
            size="lg"
          >
            {copy.actions.viewServices}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-surface-soft py-16" aria-labelledby="rutas-title">
        <div className="container-shell grid gap-8 md:grid-cols-3">
          <h2
            id="rutas-title"
            className="text-2xl font-semibold tracking-[-0.03em] text-night"
          >
            {copy.notFound.routesTitle}
          </h2>
          <ul className="grid gap-3 text-sm text-muted md:col-span-2 md:grid-cols-2">
            <li>
              <ButtonLink
                href={localizedPath(locale, routes.about)}
                variant="quiet"
              >
                {labels.about}
              </ButtonLink>
            </li>
            <li>
              <ButtonLink
                href={localizedPath(locale, routes.contact)}
                variant="quiet"
              >
                {labels.contact}
              </ButtonLink>
            </li>
            <li>
              <ButtonLink
                href={localizedPath(locale, routes.support)}
                variant="quiet"
              >
                {labels.support}
              </ButtonLink>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
