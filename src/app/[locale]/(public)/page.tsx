import { cn } from "cn";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Cpu, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { FaqAccordion } from "@/components/faq-accordion";
import { FinalCta } from "@/components/final-cta";
import { HeroVisual } from "@/components/hero-visual";
import { Icon } from "@/components/icon";
import { ProcessSteps } from "@/components/process-steps";
import {
  ProblemConsole,
  type ProblemConsoleItem,
} from "@/components/problem-console";
import { SectionHeading } from "@/components/section-heading";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes, trustIndicators } from "@/lib/site";
import {
  getDictionary,
  getLocalizedBenefits,
  getLocalizedFaq,
  getLocalizedProblems,
  getLocalizedProcessSteps,
  getLocalizedServiceBySlug,
  getLocalizedServiceCategories,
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
  const categories = getLocalizedServiceCategories(locale);
  const technologyCategories = getLocalizedTechnologyCategories(locale);
  const problems = getLocalizedProblems(locale);
  const benefits = getLocalizedBenefits(locale);
  const processSteps = getLocalizedProcessSteps(locale);
  const faq = getLocalizedFaq(locale);
  const confirmedIndicators = trustIndicators.filter(
    (indicator) => indicator.value !== null,
  );

  const consoleItems: ProblemConsoleItem[] = problems.map((problem) => {
    const service = getLocalizedServiceBySlug(locale, problem.serviceSlug);

    return {
      id: problem.id,
      title: problem.title,
      icon: problem.icon,
      href: localizedPath(locale, `${routes.services}/${problem.serviceSlug}`),
      serviceTitle: service?.title ?? copy.actions.viewAllServices,
    };
  });

  return (
    <main>
      {/* 1 — HERO: portátil 3D flotante, base tecnológica y HUD. */}
      <section
        className="surface-dark relative overflow-hidden"
        aria-labelledby="hero-title"
      >
        <div className="starfield pointer-events-none absolute inset-0 opacity-60" />
        <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="spatial-glow spatial-glow-cyan glow-pulse absolute -right-40 top-0 size-[42rem] opacity-50"
        />
        <div
          aria-hidden="true"
          className="spatial-glow spatial-glow-accent absolute -bottom-[30%] -left-52 size-[34rem] opacity-40"
        />

        <div className="container-shell relative grid gap-14 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <div className="hero-reveal hero-reveal-1 flex items-center gap-3">
              <span className="hud-pulse hud-dot" aria-hidden="true" />
              <span className="eyebrow text-cyan">{copy.home.eyebrow}</span>
            </div>
            <h1
              id="hero-title"
              className="text-glow hero-reveal hero-reveal-2 mt-7 max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ice sm:text-5xl lg:text-[3.85rem]"
            >
              {copy.home.title}
            </h1>
            <p className="hero-reveal hero-reveal-3 mt-7 max-w-xl text-base leading-7 text-ice/80 sm:text-lg">
              {copy.home.description}
            </p>

            <div className="hero-reveal hero-reveal-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={localizedPath(locale, routes.support)}
                variant="accent"
                size="lg"
              >
                {copy.actions.requestSupport}
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={localizedPath(locale, routes.services)}
                variant="outline"
                size="lg"
              >
                {copy.actions.exploreServices}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <p className="hero-reveal hero-reveal-4 mt-8 max-w-lg border-l-2 border-energy pl-4 text-sm leading-6 text-ice/70">
              {copy.home.heroNote}
            </p>

            <div className="hero-reveal hero-reveal-4 mt-12 grid gap-6 border-t border-line-light/60 pt-8 sm:grid-cols-3">
              {copy.home.pillars.map((pillar) => (
                <div key={pillar.label} className="min-w-0">
                  <p className="flex items-center gap-2 text-sm font-medium text-ice">
                    <span className="hud-dot shrink-0" aria-hidden="true" />
                    {pillar.label}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-ice/60">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-reveal hero-reveal-5 lg:pl-4">
            <HeroVisual
              labels={copy.heroVisual}
              imageAlt={copy.home.heroImageAlt}
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="spatial-scanline energy-flow pointer-events-none absolute inset-x-0 bottom-0 h-px"
        />
      </section>

      {/* 2 — SOCIAL PROOF: panel tecnológico horizontal con divisores luminosos. */}
      <section
        className="surface-ice relative overflow-hidden border-y border-line-light/60 py-20 lg:py-28"
        aria-labelledby="confianza-title"
      >
        <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="spatial-glow spatial-glow-cyan absolute -right-40 -top-40 size-[36rem] opacity-40"
        />
        <div
          aria-hidden="true"
          className="spatial-scanline energy-flow pointer-events-none absolute inset-x-0 top-0 h-px"
        />

        <div className="container-shell relative">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-16">
            <SectionHeading
              id="confianza-title"
              eyebrow={copy.home.trust.eyebrow}
              title={copy.home.trust.title}
              description={copy.home.trust.description}
            />

            <div className="hud-panel hud-corners relative p-5 lg:w-full lg:max-w-xs lg:justify-self-end">
              <span className="hud-corner-tr" />
              <span className="hud-corner-bl" />
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-cyan">
                  {copy.home.trust.servicesLabel}
                </span>
                <span className="hud-pulse hud-dot hud-dot--accent" aria-hidden="true" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={localizedPath(
                      locale,
                      `${routes.services}/${service.slug}`,
                    )}
                    className="border border-cyan/25 bg-cyan/5 px-3 py-2 text-xs font-medium text-ice transition-colors hover:border-cyan hover:bg-cyan/10"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Franja horizontal: categorías de dispositivos atendidos. */}
          <div className="mt-16">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-cyan">
              {copy.home.trust.equipmentLabel}
            </p>
            <div className="mt-6 grid border-t border-line-light/60 sm:grid-cols-2 lg:grid-cols-4">
              {technologyCategories.map((category, index) => (
                <div
                  key={category.title}
                  className={cn(
                    "relative flex gap-4 border-b border-line-light/60 py-6 sm:pr-6 lg:border-b-0 lg:border-r lg:pr-8 lg:last:border-r-0",
                    index % 2 === 0 && "sm:border-r",
                  )}
                >
                  <span className="font-mono text-[0.65rem] tabular-nums text-cyan">
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="grid size-8 shrink-0 place-items-center border border-cyan/30 bg-cyan/5 text-cyan">
                        <Icon name={category.icon} className="size-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-ice">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-muted">
                      {category.description}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-10 bg-cyan/60 lg:hidden"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Áreas de solución: columnas con indicador luminoso superior. */}
          <div className="mt-14">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-cyan">
              {copy.home.trust.solutionsLabel}
            </p>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {categories.map((category) => (
                <div
                  key={category.number}
                  className="border-t-2 border-cyan/60 pt-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-energy">
                      {category.number}
                    </span>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-ice">
                      {category.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {category.description}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {(category.slugs as readonly string[]).map((slug) => {
                      const service = getLocalizedServiceBySlug(locale, slug);

                      return service ? (
                        <li key={slug}>
                          <Link
                            href={localizedPath(
                              locale,
                              `${routes.services}/${slug}`,
                            )}
                            className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-cyan"
                          >
                            <span
                              aria-hidden="true"
                              className="size-1 shrink-0 bg-energy"
                            />
                            {service.title}
                            <ArrowUpRight
                              className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Espacio preparado: solo se publica cuando el dato esté confirmado. */}
          {confirmedIndicators.length > 0 ? (
            <div className="mt-14 grid gap-6 border-t border-line-light/60 pt-8 sm:grid-cols-4">
              {confirmedIndicators.map((indicator) => (
                <div key={indicator.label}>
                  <p className="text-2xl font-semibold tracking-[-0.03em] text-cyan">
                    {indicator.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    {indicator.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
          <p className="mt-12 max-w-2xl text-xs leading-5 text-ice/55">
            {copy.home.trust.note}
          </p>
        </div>
      </section>

      {/* 3 — PROBLEM: consola de diagnóstico con pantalla de alertas. */}
      <section
        className="surface-dark relative overflow-hidden border-y border-line-light/60 py-20 lg:py-28"
        aria-labelledby="problema-title"
      >
        <div className="starfield pointer-events-none absolute inset-0 opacity-40" />
        <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="spatial-glow spatial-glow-accent absolute -left-40 top-1/4 size-[30rem] opacity-40"
        />

        <div className="container-shell relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              id="problema-title"
              inverse
              eyebrow={copy.home.problem.eyebrow}
              title={copy.home.problem.title}
              description={copy.home.problem.description}
            />
            <div className="hud-panel hud-corners relative mt-10 border-l-2 border-energy p-5">
              <span className="hud-corner-tr" />
              <span className="hud-corner-bl" />
              <p className="text-xl font-semibold leading-8 text-ice sm:text-2xl">
                {copy.home.problem.resolution}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                {copy.home.problem.note}
              </p>
            </div>
            <ButtonLink
              href={localizedPath(locale, routes.support)}
              variant="accent"
              className="mt-8"
            >
              {copy.actions.howToRequestSupport}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <ProblemConsole
            items={consoleItems}
            serviceLabel={copy.home.problem.serviceLabel}
            listLabel={copy.home.problem.listLabel}
          />
        </div>
      </section>

      {/* 4 — BENEFITS: composición asimétrica, sin tarjetas idénticas. */}
      <section
        className="relative overflow-hidden border-y border-line-light/60 bg-background py-20 lg:py-28"
        aria-labelledby="beneficios-title"
      >
        <div className="spatial-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="spatial-glow spatial-glow-cyan absolute -right-40 top-1/3 size-[36rem] opacity-40"
        />

        <div className="container-shell relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              id="beneficios-title"
              eyebrow={copy.home.benefits.eyebrow}
              title={copy.home.benefits.title}
              description={copy.home.benefits.description}
            />

            {/* Núcleo de diagnóstico integrado en el fondo. */}
            <div
              aria-hidden="true"
              className="relative mt-12 aspect-square w-full max-w-xs"
            >
              <div className="spatial-ring ring-spin absolute inset-0" />
              <div className="spatial-ring spatial-ring-inverse absolute inset-[14%]" />
              <div className="absolute inset-[28%] rounded-full border border-energy/45" />
              <div className="absolute left-1/2 top-0 h-full w-px bg-cyan/20" />
              <div className="absolute left-0 top-1/2 h-px w-full bg-cyan/20" />
              <div className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan/40 bg-electric/10 shadow-[0_0_40px_rgba(8,123,255,0.35)]">
                <Cpu className="size-6 text-cyan" />
              </div>
              <span className="hud-pulse hud-dot absolute left-1/2 top-[14%] -translate-x-1/2" />
              <span className="hud-dot hud-dot--accent absolute right-[14%] top-1/2 -translate-y-1/2" />
            </div>
            <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-cyan/60">
              {copy.home.benefits.diagramCaption}
            </p>
          </div>

          <div>
            {/* Primer beneficio destacado. */}
            {benefits[0] ? (
              <div className="hud-panel hud-corners relative p-7">
                <span className="hud-corner-tr" />
                <span className="hud-corner-bl" />
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tabular-nums text-energy">
                    01 / {String(benefits.length).padStart(2, "0")}
                  </span>
                  <Icon name={benefits[0].icon} className="size-7 text-cyan" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-ice">
                  {benefits[0].title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                  {benefits[0].description}
                </p>
                <div className="spatial-scanline absolute inset-x-0 bottom-0 h-px" />
              </div>
            ) : null}

            {/* Resto: raíles luminosos escalonados, no tarjetas. */}
            <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {benefits.slice(1).map((benefit, index) => (
                <div
                  key={benefit.id}
                  className={cn(
                    "relative pl-5",
                    index % 2 === 1 && "sm:mt-10",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-cyan via-electric/40 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-px w-4 bg-cyan"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.65rem] tabular-nums text-cyan">
                      0{index + 2}
                    </span>
                    <Icon
                      name={benefit.icon}
                      className="size-5 text-cyan/80"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-[-0.02em] text-ice">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 — HOW IT WORKS: recorrido conectado por energía. */}
      <section
        className="surface-ice relative overflow-hidden border-y border-line-light/60 py-20 lg:py-28"
        aria-labelledby="como-funciona-title"
      >
        <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="spatial-glow spatial-glow-cyan absolute left-1/2 top-0 size-[38rem] -translate-x-1/2 opacity-30"
        />

        <div className="container-shell relative">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
            <SectionHeading
              id="como-funciona-title"
              eyebrow={copy.home.how.eyebrow}
              title={copy.home.how.title}
              description={copy.home.how.description}
            />
            <p className="max-w-md border-l-2 border-energy pl-5 text-sm leading-6 text-muted lg:justify-self-end">
              {copy.home.how.note}
            </p>
          </div>
          <div className="mt-16">
            <ProcessSteps steps={processSteps} />
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-line-light/60 pt-8">
            <ButtonLink
              href={localizedPath(locale, routes.support)}
              variant="accent"
            >
              {copy.home.how.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <p className="text-sm text-muted">
              {copy.site.contact.responseNote}
            </p>
          </div>
        </div>
      </section>

      {/* 6 — FAQ: panel HUD contrastado y acordeón accesible. */}
      <section
        className="bg-background py-20 lg:py-28"
        aria-labelledby="faq-title"
      >
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="surface-cobalt hud-corners tech-frame relative overflow-hidden border border-cyan/25 p-8 sm:p-10 lg:p-12">
            <span className="hud-corner-tr" />
            <span className="hud-corner-bl" />
            <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-50" />
            <div
              aria-hidden="true"
              className="spatial-glow spatial-glow-cyan absolute -right-16 -top-16 size-64 opacity-60"
            />
            <div
              aria-hidden="true"
              className="spatial-ring absolute -bottom-20 -left-20 size-64 opacity-40"
            />
            <div className="relative">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-cyan" aria-hidden="true" />
                <span className="eyebrow text-cyan">
                  {copy.home.faq.eyebrow}
                </span>
              </div>
              <h2
                id="faq-title"
                className="mt-6 text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-ice sm:text-4xl"
              >
                {copy.home.faq.title}
              </h2>
              <p className="mt-5 text-sm leading-7 text-ice/80">
                {copy.home.faq.description}
              </p>
              <div className="mt-10 border-t border-cyan/25 pt-6">
                <p className="text-sm text-ice/80">{copy.home.faq.note}</p>
                <Link
                  href={localizedPath(locale, routes.support)}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan transition-colors hover:text-ice"
                >
                  {copy.actions.howToRequestSupport}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:pt-4">
            <FaqAccordion items={faq} label={copy.home.faq.title} />
          </div>
        </div>
      </section>

      {/* 7 — CTA final. */}
      <FinalCta locale={locale} />
    </main>
  );
}
