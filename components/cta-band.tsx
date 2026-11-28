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
}: {
  locale: Locale;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const copy = getDictionary(locale).cta;

  return (
    <section className="surface-dark border-t border-line-light" aria-labelledby="cta-title">
      <div className="container-shell grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
        <div>
          <span className="eyebrow text-turquoise">{eyebrow ?? copy.eyebrow}</span>
          <h2
            id="cta-title"
            className="mt-6 max-w-xl text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-bone sm:text-4xl lg:text-[2.75rem]"
          >
            {title ?? copy.title}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-bone/70">
            {description ?? copy.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localizedPath(locale, routes.contact)} size="lg">
              {copy.contactButton}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={siteConfig.storeUrl}
              variant="inverse"
              size="lg"
              external
            >
              {copy.storeButton}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div className="border-t border-line-light pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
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
