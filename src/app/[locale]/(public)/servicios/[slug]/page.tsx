import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { PageHero } from "@/components/page-hero";
import { ProcessSteps } from "@/components/process-steps";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { routes, siteConfig } from "@/lib/site";
import {
  getDictionary,
  getLocalizedProcessSteps,
  getLocalizedServiceBySlug,
  getLocalizedServices,
} from "@/lib/translations";

type ServicePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

// Fuerza una respuesta 404 real para slugs no listados antes de iniciar el stream.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = resolveLocale(rawLocale);
  const service = getLocalizedServiceBySlug(locale, slug);

  if (!service) {
    return {
      metadataBase: new URL(siteConfig.url),
      title: getDictionary(locale).metadata.serviceNotFound,
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    locale,
    title: service.title,
    description: service.description,
    path: `${routes.services}/${service.slug}`,
    type: "article",
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);
  const service = getLocalizedServiceBySlug(locale, slug);

  if (!service) {
    notFound();
  }

  const processSteps = getLocalizedProcessSteps(locale);
  const relatedServices = getLocalizedServices(locale)
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);
  const labels = copy.servicePage;

  return (
    <main>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.description}
        code="SVC"
        index="03"
      >
        <nav
          aria-label={copy.nav.breadcrumb}
          className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted"
        >
          <Link
            href={localizedPath(locale, routes.home)}
            className="transition-colors hover:text-primary"
          >
            {copy.common.home}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={localizedPath(locale, routes.services)}
            className="transition-colors hover:text-primary"
          >
            {copy.common.services}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-primary" aria-current="page">
            {service.title}
          </span>
        </nav>
      </PageHero>

      <section
        className="bg-background py-16 lg:py-24"
        aria-labelledby="alcance-title"
      >
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            <div>
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center border border-line text-primary">
                  <Icon name={service.icon} className="size-5" />
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  {service.category}
                </span>
              </div>
              <h2
                id="alcance-title"
                className="mt-8 text-3xl font-semibold tracking-[-0.035em] text-ice"
              >
                {labels.includes}
              </h2>
              <ul className="mt-8 space-y-4">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 text-sm leading-6 text-muted"
                  >
                    <Check
                      className="mt-1 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {labels.approach}
              </h2>
              <ul className="mt-6 space-y-5">
                {service.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="border-b border-line pb-5 text-lg tracking-[-0.02em] text-ice"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {labels.typicalCases}
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.typicalCases.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-6 text-muted"
                    >
                      <span
                        className="mt-2.5 size-1 shrink-0 bg-primary"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-surface-soft py-16 lg:py-24"
        aria-labelledby="metodo-title"
      >
        <div className="container-shell">
          <span className="eyebrow text-primary">{labels.methodEyebrow}</span>
          <h2
            id="metodo-title"
            className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-ice"
          >
            {labels.methodTitle}
          </h2>
          <div className="mt-14">
            <ProcessSteps steps={processSteps} />
          </div>
        </div>
      </section>

      <section
        className="bg-background py-16 lg:py-20"
        aria-labelledby="relacionados-title"
      >
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2
              id="relacionados-title"
              className="text-2xl font-semibold tracking-[-0.03em] text-ice"
            >
              {labels.relatedTitle}
            </h2>
            <ButtonLink
              href={localizedPath(locale, routes.services)}
              variant="quiet"
            >
              {copy.actions.viewCatalog}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {relatedServices.map((item) => (
              <Link
                key={item.slug}
                href={localizedPath(
                  locale,
                  `${routes.services}/${item.slug}`,
                )}
                className="group flex items-start justify-between gap-4 border-t border-line pt-5 transition-colors hover:border-primary"
              >
                <span>
                  <span className="block text-base font-medium text-ice">
                    {item.title}
                  </span>
                  <span className="mt-2 block text-xs leading-5 text-muted">
                    {item.shortDescription}
                  </span>
                </span>
                <ArrowUpRight
                  className="mt-1 size-4 shrink-0 text-primary/40 transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        eyebrow={labels.ctaEyebrow}
        title={`${labels.ctaTitlePrefix} ${service.title.toLowerCase()}?`}
        description={labels.ctaDescription}
      />
    </main>
  );
}
