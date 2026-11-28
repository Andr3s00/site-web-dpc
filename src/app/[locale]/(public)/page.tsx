import { cn } from "cn";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { HeroVisual } from "@/components/hero-visual";
import { Icon } from "@/components/icon";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeading } from "@/components/section-heading";
import { ServiceRow } from "@/components/service-row";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes } from "@/lib/site";
import {
  getDictionary,
  getLocalizedDifferentials,
  getLocalizedProcessSteps,
  getLocalizedServices,
  getLocalizedTechnologyCategories,
} from "@/lib/translations";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);

  return pageMetadata({
    locale,
    title: copy.metadata.homeTitle,
    description: copy.metadata.homeDescription,
    path: routes.home,
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);
  const services = getLocalizedServices(locale);
  const differentials = getLocalizedDifferentials(locale);
  const processSteps = getLocalizedProcessSteps(locale);
  const technologyCategories = getLocalizedTechnologyCategories(locale);
  const layers = [
    { label: copy.home.layerOne, width: "w-3/4" },
    { label: copy.home.layerTwo, width: "w-1/2" },
    { label: copy.home.layerThree, width: "w-2/3" },
  ];

  return (
    <main>
      <section
        className="surface-dark relative overflow-hidden"
        aria-labelledby="hero-title"
      >
        <div className="spatial-grid pointer-events-none absolute inset-0" />
        <div className="container-shell relative grid gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <span className="eyebrow text-turquoise">{copy.home.eyebrow}</span>
            <h1
              id="hero-title"
              className="mt-7 max-w-3xl text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-bone sm:text-5xl lg:text-[3.85rem]"
            >
              {copy.home.titleLead}{" "}
              <span className="text-turquoise">{copy.home.titleAccent}</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-bone/70 sm:text-lg">
              {copy.home.description}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={localizedPath(locale, routes.services)}
                size="lg"
              >
                {copy.actions.exploreServices}
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={localizedPath(locale, routes.contact)}
                variant="inverse"
                size="lg"
              >
                {copy.actions.requestSupport}
              </ButtonLink>
            </div>

            <div className="mt-14 grid gap-6 border-t border-line-light pt-8 sm:grid-cols-3">
              {copy.home.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <p className="text-sm font-medium text-bone">{pillar.label}</p>
                  <p className="mt-2 text-xs leading-5 text-bone/55">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <HeroVisual locale={locale} />
        </div>
      </section>

      <section
        className="bg-background py-20 lg:py-28"
        aria-labelledby="servicios-home-title"
      >
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                id="servicios-home-title"
                eyebrow={copy.home.servicesEyebrow}
                title={
                  <>
                    {copy.home.servicesTitleLead}{" "}
                    <span className="text-deep">
                      {copy.home.servicesTitleAccent}
                    </span>
                  </>
                }
                description={copy.home.servicesDescription}
              />
              <ButtonLink
                href={localizedPath(locale, routes.services)}
                variant="quiet"
                className="mt-8"
              >
                {copy.actions.viewAllServices}
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div>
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
        </div>
      </section>

      <section
        className="surface-dark border-y border-line-light py-20 lg:py-28"
        aria-labelledby="cobertura-title"
      >
        <div className="container-shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="cobertura-title"
              inverse
              eyebrow={copy.home.coverageEyebrow}
              title={
                <>
                  {copy.home.coverageTitleLead}{" "}
                  <span className="text-turquoise">
                    {copy.home.coverageTitleAccent}
                  </span>
                </>
              }
              description={copy.home.coverageDescription}
            />

            <div className="mt-12 border-t border-line-light">
              {technologyCategories.map((category) => (
                <div
                  key={category.title}
                  className="flex items-start gap-5 border-b border-line-light py-5"
                >
                  <span className="w-20 shrink-0 pt-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-turquoise">
                    {category.label}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-medium text-bone">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-bone/60">
                      {category.description}
                    </p>
                  </div>
                  <Icon
                    name={category.icon}
                    className="mt-1 size-4 shrink-0 text-turquoise"
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto aspect-[4/3] w-full max-w-lg self-center"
          >
            <div className="spatial-grid absolute inset-0" />
            <div className="spatial-glow absolute left-[30%] top-[20%] size-[60%]" />
            {layers.map((layer, index) => (
              <div
                key={layer.label}
                className={cnLayerPosition(index)}
              >
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-turquoise">
                  {copy.home.layerPrefix} 0{index + 1}
                </span>
                <p className="mt-2 text-sm text-bone">{layer.label}</p>
                {index < 2 ? (
                  <div className="mt-4 h-1 w-full bg-bone/10">
                    <div className={cn("h-full bg-turquoise", layer.width)} />
                  </div>
                ) : (
                  <div className="mt-4 flex items-center gap-2 text-xs text-bone/60">
                    <span className="size-1.5 bg-turquoise" />
                    {copy.home.layerConnected}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-surface-soft py-20 lg:py-28"
        aria-labelledby="diferenciales-title"
      >
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <SectionHeading
              id="diferenciales-title"
              eyebrow={copy.home.workingEyebrow}
              title={
                <>
                  {copy.home.workingTitleLead}{" "}
                  <span className="text-deep">
                    {copy.home.workingTitleAccent}
                  </span>
                </>
              }
              description={copy.home.workingDescription}
            />
          </div>

          <div className="border-t border-line">
            {differentials.map((differential) => (
              <div
                key={differential.number}
                className="grid gap-4 border-b border-line py-7 sm:grid-cols-[3rem_1fr_auto] sm:gap-6"
              >
                <span className="font-mono text-xs text-deep/60">
                  {differential.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-night">
                    {differential.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                    {differential.description}
                  </p>
                </div>
                <Icon
                  name={differential.icon}
                  className="size-5 text-turquoise sm:mt-1"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-background py-20 lg:py-28"
        aria-labelledby="proceso-title"
      >
        <div className="container-shell">
          <div>
            <SectionHeading
              id="proceso-title"
              eyebrow={copy.home.processEyebrow}
              title={copy.home.processTitle}
              description={copy.home.processDescription}
            />
          </div>
          <div className="mt-14">
            <ProcessSteps steps={processSteps} />
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-line pt-8">
            <ButtonLink
              href={localizedPath(locale, routes.support)}
              variant="outline"
            >
              {copy.actions.howToRequestSupport}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <p className="text-sm text-muted">{copy.site.contact.responseNote}</p>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} />
    </main>
  );
}

function cnLayerPosition(index: number) {
  return [
    "absolute left-[4%] top-[8%] w-[72%] border border-line-light bg-night/90 p-5",
    "absolute left-[18%] top-[34%] w-[72%] border border-line-light bg-night/90 p-5",
    "absolute bottom-[6%] right-[2%] w-[68%] border border-turquoise/50 bg-night/90 p-5",
  ][index];
}
