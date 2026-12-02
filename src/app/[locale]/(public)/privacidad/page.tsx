import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

type PrivacyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);

  return {
    ...pageMetadata({
      locale,
      title: copy.metadata.privacyTitle,
      description: copy.metadata.privacyDescription,
      path: routes.privacy,
    }),
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = getDictionary(locale);

  return (
    <main>
      <PageHero
        eyebrow={copy.privacy.eyebrow}
        title={copy.privacy.title}
        description={copy.privacy.description}
        code="PRV"
        index="07"
      />

      <section
        className="bg-background py-16 lg:py-24"
        aria-labelledby="privacidad-title"
      >
        <div className="container-shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <h2
            id="privacidad-title"
            className="text-2xl font-semibold tracking-[-0.03em] text-ice"
          >
            {copy.privacy.statusTitle}
          </h2>
          <div className="max-w-2xl space-y-6 text-sm leading-7 text-muted">
            {copy.privacy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              {copy.privacy.contactPrefix}{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="text-primary underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
