import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ServiceRow } from "@/components/service-row";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import {
  getServicesBySlugs,
  serviceCategories,
  services,
} from "@/lib/services";
import { routes } from "@/lib/site";

type ServicesPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  return pageMetadata({
    locale: resolveLocale(rawLocale),
    title: "Servicios",
    description:
      "Conoce los servicios de soporte técnico, mantenimiento, reparación, optimización, redes y seguridad digital de Doctor de Computadores.",
    path: routes.services,
  });
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return (
    <main>
      <PageHero
        eyebrow="Servicios"
        title="Soluciones para cada capa de tu tecnología."
        description="Revisamos equipos, sistemas y conexiones con un mismo criterio: entender el contexto antes de intervenir y explicar las opciones con claridad."
      />

      <section className="bg-background py-16 lg:py-24" aria-labelledby="catalogo-title">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow text-deep">Catálogo</span>
              <h2
                id="catalogo-title"
                className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-night"
              >
                Servicios disponibles
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Cada enlace abre una ficha con el alcance del servicio, los casos
              habituales y el tipo de trabajo que se realiza.
            </p>
          </div>

          <div className="mt-12 grid gap-x-14">
            {services.map((service, index) => (
              <ServiceRow
                key={service.slug}
                service={service}
                index={index + 1}
                locale={locale}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-soft py-16 lg:py-24" aria-labelledby="categorias-title">
        <div className="container-shell">
          <span className="eyebrow text-deep">Organización</span>
          <h2
            id="categorias-title"
            className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-night"
          >
            Tres áreas, un mismo enfoque
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {serviceCategories.map((category) => {
              const categoryServices = getServicesBySlugs(category.slugs);

              return (
                <article key={category.number} className="border-t border-line pt-6">
                  <span className="font-mono text-xs text-deep/60">
                    {category.number}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-night">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {category.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {categoryServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={localizedPath(
                            locale,
                            `${routes.services}/${service.slug}`,
                          )}
                          className="group inline-flex items-center gap-2 text-sm font-medium text-deep transition-colors hover:text-turquoise"
                        >
                          <span className="size-1 bg-turquoise" aria-hidden="true" />
                          {service.title}
                          <ArrowUpRight
                            className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        eyebrow="¿No sabes por dónde empezar?"
        title="Describe el problema y lo orientamos."
        description="No necesitas tener claro el nombre del servicio. Cuéntanos qué ocurre y desde cuándo, y ayudamos a identificar por dónde empezar."
      />
    </main>
  );
}
