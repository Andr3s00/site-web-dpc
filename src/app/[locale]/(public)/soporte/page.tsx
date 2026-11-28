import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ProcessSteps } from "@/components/process-steps";
import { processSteps, supportTopics } from "@/lib/content";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes } from "@/lib/site";

type SupportPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: SupportPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  return pageMetadata({
    locale: resolveLocale(rawLocale),
    title: "Soporte",
    description:
      "Cómo solicitar soporte técnico, qué información preparar y cómo se desarrolla la atención en Doctor de Computadores.",
    path: routes.support,
  });
}

export default async function SupportPage({ params }: SupportPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return (
    <main>
      <PageHero
        eyebrow="Soporte"
        title="Primero, entendamos el problema."
        description="Esta página reúne lo que necesitas saber para iniciar una solicitud: por dónde escribir, qué datos preparar y cómo se organiza la atención."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={localizedPath(locale, routes.contact)} size="lg">
            Ir a contacto
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={localizedPath(locale, routes.services)} variant="outline" size="lg">
            Ver servicios
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-background py-16 lg:py-24" aria-labelledby="preguntas-title">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <span className="eyebrow text-deep">Preguntas frecuentes</span>
            <h2
              id="preguntas-title"
              className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-night"
            >
              Antes de escribirnos
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted">
              Si tu situación no aparece aquí, puedes describirla directamente
              por cualquiera de los canales de contacto.
            </p>
          </div>

          <dl className="border-t border-line">
            {supportTopics.map((topic) => (
              <div key={topic.question} className="border-b border-line py-7">
                <dt className="text-lg font-medium tracking-[-0.02em] text-night">
                  {topic.question}
                </dt>
                <dd className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                  {topic.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-surface-soft py-16 lg:py-24" aria-labelledby="flujo-title">
        <div className="container-shell">
          <span className="eyebrow text-deep">Atención</span>
          <h2
            id="flujo-title"
            className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-night"
          >
            Cómo se organiza una solicitud
          </h2>
          <div className="mt-14">
            <ProcessSteps steps={processSteps} />
          </div>
          <div className="mt-14 flex flex-wrap gap-6 border-t border-line pt-8">
            <Link
              href={localizedPath(locale, routes.contact)}
              className="inline-flex items-center gap-2 text-sm font-medium text-deep transition-colors hover:text-turquoise"
            >
              Enviar un mensaje
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={localizedPath(locale, routes.services)}
              className="inline-flex items-center gap-2 text-sm font-medium text-deep transition-colors hover:text-turquoise"
            >
              Revisar el catálogo de servicios
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        eyebrow="Soporte técnico"
        title="Estamos listos para ayudarte."
        description="Cuéntanos qué ocurre con tu equipo y te orientaremos sobre los siguientes pasos."
      />
    </main>
  );
}
