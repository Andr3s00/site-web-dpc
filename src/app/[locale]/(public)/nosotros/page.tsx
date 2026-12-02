import { cn } from "cn";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";
import { getDictionary, getLocalizedDifferentials } from "@/lib/translations";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);

  return pageMetadata({
    locale,
    title: copy.metadata.aboutTitle,
    description: copy.metadata.aboutDescription,
    path: routes.about,
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);
  const differentials = getLocalizedDifferentials(locale);
  const steps = copy.about.steps;
  const contact = copy.site.contact;

  return (
    <main>
      <PageHero
        eyebrow={copy.about.eyebrow}
        title={copy.about.title}
        description={copy.about.description}
        code="ABT"
        index="04"
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={localizedPath(locale, routes.services)} size="lg">
            {copy.actions.viewServices}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            href={localizedPath(locale, routes.contact)}
            variant="outline"
            size="lg"
          >
            {copy.actions.talkToTeam}
          </ButtonLink>
        </div>
      </PageHero>

      <section
        className="bg-background py-16 lg:py-24"
        aria-labelledby="principios-title"
      >
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="principios-title"
            eyebrow={copy.about.principlesEyebrow}
            title={
              <>
                {copy.about.principlesTitleLead}{" "}
                <span className="text-primary">
                  {copy.about.principlesTitleAccent}
                </span>
              </>
            }
            description={copy.about.principlesDescription}
          />

          <div className="border-t border-line">
            {differentials.map((differential) => (
              <div
                key={differential.number}
                className="grid gap-4 border-b border-line py-7 sm:grid-cols-[3rem_1fr_auto] sm:gap-6"
              >
                <span className="font-mono text-xs tabular-nums text-primary">
                  {differential.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ice">
                    {differential.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                    {differential.description}
                  </p>
                </div>
                <Icon
                  name={differential.icon}
                  className="size-5 text-primary sm:mt-1"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="surface-dark relative overflow-hidden border-y border-line-light py-16 lg:py-24"
        aria-labelledby="enfoque-title"
      >
        <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-50" />
        <div className="container-shell relative grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="enfoque-title"
              inverse
              eyebrow={copy.about.approachEyebrow}
              title={
                <>
                  {copy.about.approachTitleLead}{" "}
                  <span className="text-ice">
                    {copy.about.approachTitleAccent}
                  </span>
                </>
              }
              description={copy.about.approachDescription}
            />
            <p className="mt-8 max-w-lg text-sm leading-6 text-ice/75">
              {copy.about.pendingNote}
            </p>
          </div>

          <div className="tech-frame relative mx-auto aspect-[4/3] w-full max-w-lg self-center overflow-hidden border border-line-light bg-night">
            <Image
              src="/images/about-workbench.jpg"
              alt={copy.about.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-night/85 via-primary/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="spatial-grid spatial-grid-inverse absolute inset-0 opacity-30"
            />

            {steps.map((step, index) => (
              <div key={step.label} className={cnStepPosition(index)}>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ice/80">
                  {copy.about.stepPrefix} 0{index + 1}
                </span>
                <p className="mt-2 text-base text-white">{step.label}</p>
                <p className="mt-2 text-xs leading-5 text-ice/75">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-surface-soft py-16 lg:py-20"
        aria-labelledby="datos-title"
      >
        <div className="container-shell grid gap-8 md:grid-cols-[auto_1fr] md:items-start md:gap-16">
          <h2
            id="datos-title"
            className="text-2xl font-semibold tracking-[-0.03em] text-ice"
          >
            {copy.about.infoTitle}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {copy.about.infoName}
              </p>
              <p className="mt-2 text-sm text-ice">{siteConfig.name}</p>
            </div>
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {copy.about.infoLocation}
              </p>
              <p className="mt-2 text-sm text-ice">{contact.location}</p>
            </div>
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {copy.about.infoSchedule}
              </p>
              <p className="mt-2 text-sm text-ice">{contact.schedule}</p>
            </div>
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {copy.about.infoStore}
              </p>
              <a
                href={siteConfig.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
              >
                {copy.about.infoStoreLink}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        eyebrow={copy.about.ctaEyebrow}
        title={copy.about.ctaTitle}
        description={copy.about.ctaDescription}
      />
    </main>
  );
}

function cnStepPosition(index: number) {
  return cn(
    "border border-line-light bg-night/90 p-5",
    [
      "absolute left-[6%] top-[10%] w-[74%]",
      "absolute right-[4%] top-[36%] w-[72%]",
      "absolute bottom-[7%] left-[12%] w-[70%] border-accent/50",
    ][index],
  );
}
