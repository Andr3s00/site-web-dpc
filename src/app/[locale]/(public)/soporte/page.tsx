import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { ProcessSteps } from "@/components/process-steps";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes } from "@/lib/site";
import {
  getDictionary,
  getLocalizedProcessSteps,
  getLocalizedSupportTopics,
} from "@/lib/translations";

type SupportPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: SupportPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);

  return pageMetadata({
    locale,
    title: copy.metadata.supportTitle,
    description: copy.metadata.supportDescription,
    path: routes.support,
  });
}

export default async function SupportPage({ params }: SupportPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);
  const processSteps = getLocalizedProcessSteps(locale);
  const faq = getLocalizedSupportTopics(locale).map((topic, index) => ({
    id: `support-${index + 1}`,
    question: topic.question,
    answer: topic.answer,
  }));

  return (
    <main>
      <PageHero
        eyebrow={copy.support.eyebrow}
        title={copy.support.title}
        description={copy.support.description}
        code="SUP"
        index="06"
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={localizedPath(locale, routes.contact)} size="lg">
            {copy.actions.goToContact}
            <ArrowUpRight className="size-4" aria-hidden="true" />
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

      <section
        className="bg-background py-16 lg:py-24"
        aria-labelledby="preguntas-title"
      >
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <span className="eyebrow text-primary">
              {copy.support.faqEyebrow}
            </span>
            <h2
              id="preguntas-title"
              className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-ice"
            >
              {copy.support.faqTitle}
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted">
              {copy.support.faqDescription}
            </p>
          </div>

          <FaqAccordion items={faq} label={copy.support.faqTitle} />
        </div>
      </section>

      <section
        className="bg-surface-soft py-16 lg:py-24"
        aria-labelledby="flujo-title"
      >
        <div className="container-shell">
          <span className="eyebrow text-primary">
            {copy.support.flowEyebrow}
          </span>
          <h2
            id="flujo-title"
            className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-ice"
          >
            {copy.support.flowTitle}
          </h2>
          <div className="mt-14">
            <ProcessSteps steps={processSteps} />
          </div>
          <div className="mt-14 flex flex-wrap gap-6 border-t border-line pt-8">
            <Link
              href={localizedPath(locale, routes.contact)}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
            >
              {copy.actions.sendMessage}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={localizedPath(locale, routes.services)}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
            >
              {copy.actions.reviewCatalog}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        eyebrow={copy.support.ctaEyebrow}
        title={copy.support.ctaTitle}
        description={copy.support.ctaDescription}
        primaryHref={localizedPath(locale, routes.contact)}
      />
    </main>
  );
}
