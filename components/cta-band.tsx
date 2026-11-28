import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { ContactChannels } from "@/components/contact-channels";
import { localizedPath, type Locale } from "@/lib/i18n";
import { routes, siteConfig } from "@/lib/site";

export function CtaBand({
  locale,
  eyebrow = "Contacto",
  title = "Cuéntanos qué está pasando.",
  description = "Escribe por tu canal preferido y describé el equipo y el problema. Con esa información podemos orientar la primera revisión.",
}: {
  locale: Locale;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="surface-dark border-t border-line-light" aria-labelledby="cta-title">
      <div className="container-shell grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
        <div>
          <span className="eyebrow text-turquoise">{eyebrow}</span>
          <h2
            id="cta-title"
            className="mt-6 max-w-xl text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-bone sm:text-4xl lg:text-[2.75rem]"
          >
            {title}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-bone/70">
            {description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localizedPath(locale, routes.contact)} size="lg">
              Ir a contacto
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={siteConfig.storeUrl}
              variant="inverse"
              size="lg"
              external
            >
              Tienda externa
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div className="border-t border-line-light pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
            Canales de atención
          </p>
          <div className="mt-8">
            <ContactChannels inverse />
          </div>
        </div>
      </div>
    </section>
  );
}
