import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { ContactChannels } from "@/components/contact-channels";
import { localizedPath, type Locale } from "@/lib/i18n";
import { routes, siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

export function CtaBand({
  locale,
  eyebrow,
  title,
  description,
  primaryHref,
}: {
  locale: Locale;
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryHref?: string;
}) {
  const copy = getDictionary(locale).cta;

  return (
    <section
      className="surface-dark relative overflow-hidden border-t border-line-light/60"
      aria-labelledby="cta-title"
    >
      <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="spatial-glow spatial-glow-cyan absolute -right-24 top-0 size-[30rem] opacity-60"
      />
      <div
        aria-hidden="true"
        className="spatial-ring spatial-ring-inverse absolute -left-24 -bottom-40 size-[28rem] opacity-30"
      />
      <div
        aria-hidden="true"
        className="spatial-scanline energy-flow pointer-events-none absolute inset-x-0 top-0 h-px"
      />

      <div className="container-shell relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
        <div>
          <span className="eyebrow text-cyan">{eyebrow ?? copy.eyebrow}</span>
          <h2
            id="cta-title"
            className="mt-6 max-w-xl text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-ice sm:text-4xl lg:text-[2.75rem]"
          >
            {title ?? copy.title}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-ice/75">
            {description ?? copy.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={primaryHref ?? localizedPath(locale, routes.support)}
              variant="accent"
              size="lg"
            >
              {copy.contactButton}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={siteConfig.storeUrl}
              variant="outline"
              size="lg"
              external
            >
              {copy.storeButton}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div className="hud-panel hud-corners relative border-t border-transparent p-6 pt-10 sm:p-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-8">
          <span className="hud-corner-tr" />
          <span className="hud-corner-bl" />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
            {copy.channelsLabel}
          </p>
          <div className="mt-8">
            <ContactChannels locale={locale} inverse />
          </div>
        </div>
      </div>
    </section>
  );
}
