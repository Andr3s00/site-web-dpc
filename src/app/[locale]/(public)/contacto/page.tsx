import type { Metadata } from "next";
import { ArrowUpRight, ClipboardCheck } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { ContactChannels } from "@/components/contact-channels";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);

  return pageMetadata({
    locale,
    title: copy.metadata.contactTitle,
    description: copy.metadata.contactDescription,
    path: routes.contact,
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);
  const contact = copy.site.contact;

  return (
    <main>
      <PageHero
        eyebrow={copy.contact.eyebrow}
        title={copy.contact.title}
        description={copy.contact.description}
        code="CNT"
        index="05"
      />

      <section
        className="bg-background py-16 lg:py-24"
        aria-labelledby="canales-title"
      >
        <div className="container-shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="canales-title"
              eyebrow={copy.contact.channelsEyebrow}
              title={copy.contact.channelsTitle}
              description={copy.contact.channelsDescription}
            />
            <div className="mt-10 border-t border-line pt-8">
              <ContactChannels locale={locale} />
            </div>
          </div>

          <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center border border-line text-primary">
                <ClipboardCheck className="size-5" aria-hidden="true" />
              </span>
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                {copy.contact.beforeLabel}
              </span>
            </div>
            <h2 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-ice">
              {copy.contact.helpTitle}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-muted">
              {copy.contact.helpDescription}
            </p>
            <ul className="mt-8 space-y-4">
              {copy.contact.preparation.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-ice"
                >
                  <span
                    className="mt-2.5 size-1 shrink-0 bg-primary"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-12 border border-line bg-surface p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                {copy.contact.storeTitle}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                {copy.contact.storeDescription}
              </p>
              <ButtonLink
                href={siteConfig.storeUrl}
                variant="outline"
                external
                className="mt-6"
              >
                {copy.actions.goToStore}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-surface-soft py-12"
        aria-label={copy.contact.attentionLabel}
      >
        <div className="container-shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ice">{contact.responseNote}</p>
          <p className="text-xs text-muted">
            {contact.location} Â· {contact.schedule}
          </p>
        </div>
      </section>
    </main>
  );
}
