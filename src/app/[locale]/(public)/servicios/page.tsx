import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ServiceRow } from "@/components/service-row";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes } from "@/lib/site";
import {
  getDictionary,
  getLocalizedServiceCategories,
  getLocalizedServices,
} from "@/lib/translations";

type ServicesPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);

  return pageMetadata({
    locale,
    title: copy.metadata.servicesTitle,
    description: copy.metadata.servicesDescription,
    path: routes.services,
  });
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);
  const services = getLocalizedServices(locale);
  const categories = getLocalizedServiceCategories(locale);

  return (
    <main>
      <PageHero
        eyebrow={copy.servicesPage.eyebrow}
        title={copy.servicesPage.title}
        description={copy.servicesPage.description}
        code="SVC"
        index="02"
      />

      <section
        className="bg-background py-16 lg:py-24"
        aria-labelledby="catalogo-title"
      >
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow text-primary">
                {copy.servicesPage.catalogEyebrow}
              </span>
              <h2
                id="catalogo-title"
                className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-ice"
              >
                {copy.servicesPage.catalogTitle}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              {copy.servicesPage.catalogDescription}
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

      <section
        className="bg-surface-soft py-16 lg:py-24"
        aria-labelledby="categorias-title"
      >
        <div className="container-shell">
          <span className="eyebrow text-primary">
            {copy.servicesPage.organizationEyebrow}
          </span>
          <h2
            id="categorias-title"
            className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-ice"
          >
            {copy.servicesPage.organizationTitle}
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {categories.map((category) => {
              const categoryServices = services.filter((service) =>
                (category.slugs as readonly string[]).includes(service.slug),
              );

              return (
                <article key={category.number} className="border-t border-line pt-6">
                  <span className="font-mono text-xs text-primary">
                    {category.number}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-ice">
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
                          className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
                        >
                          <span
                            className="size-1 bg-primary"
                            aria-hidden="true"
                          />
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
        eyebrow={copy.servicesPage.ctaEyebrow}
        title={copy.servicesPage.ctaTitle}
        description={copy.servicesPage.ctaDescription}
      />
    </main>
  );
}
