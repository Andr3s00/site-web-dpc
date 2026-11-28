import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { localizedPath, type Locale } from "@/lib/i18n";
import { routes } from "@/lib/site";

export function NotFoundContent({ locale }: { locale: Locale }) {
  return (
    <main>
      <PageHero
        eyebrow="Error 404"
        title="Esta página no existe."
        description="Es posible que la dirección haya cambiado o que el enlace no sea correcto. Puedes volver al inicio o revisar el catálogo de servicios."
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={localizedPath(locale, routes.home)} size="lg">
            Volver al inicio
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            href={localizedPath(locale, routes.services)}
            variant="outline"
            size="lg"
          >
            Ver servicios
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-surface-soft py-16" aria-labelledby="rutas-title">
        <div className="container-shell grid gap-8 md:grid-cols-3">
          <h2
            id="rutas-title"
            className="text-2xl font-semibold tracking-[-0.03em] text-night"
          >
            Rutas disponibles
          </h2>
          <ul className="grid gap-3 text-sm text-muted md:col-span-2 md:grid-cols-2">
            <li>
              <ButtonLink
                href={localizedPath(locale, routes.about)}
                variant="quiet"
              >
                Nosotros
              </ButtonLink>
            </li>
            <li>
              <ButtonLink
                href={localizedPath(locale, routes.contact)}
                variant="quiet"
              >
                Contacto
              </ButtonLink>
            </li>
            <li>
              <ButtonLink
                href={localizedPath(locale, routes.support)}
                variant="quiet"
              >
                Soporte
              </ButtonLink>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
