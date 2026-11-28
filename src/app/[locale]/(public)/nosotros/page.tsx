import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { differentials } from "@/lib/content";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  return pageMetadata({
    locale: resolveLocale(rawLocale),
    title: "Nosotros",
    description:
      "Conoce el enfoque de Doctor de Computadores: diagnóstico claro, explicaciones comprensibles y verificaciones antes de cerrar cada trabajo.",
    path: routes.about,
  });
}

const approachLayers = [
  {
    label: "Observar",
    text: "Leer los síntomas y revisar el equipo antes de actuar.",
  },
  {
    label: "Explicar",
    text: "Compartir lo encontrado y las opciones disponibles.",
  },
  {
    label: "Verificar",
    text: "Comprobar el resultado y dejar recomendaciones claras.",
  },
];

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return (
    <main>
      <PageHero
        eyebrow="Nosotros"
        title="Tecnología comprensible, decisiones mejor informadas."
        description="Doctor de Computadores se enfoca en acompañar el uso de la tecnología con un criterio simple: entender el problema, explicar las alternativas y verificar el resultado."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={localizedPath(locale, routes.services)} size="lg">
            Ver servicios
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            href={localizedPath(locale, routes.contact)}
            variant="outline"
            size="lg"
          >
            Hablar con el equipo
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-background py-16 lg:py-24" aria-labelledby="principios-title">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="principios-title"
            eyebrow="Principios"
            title={
              <>
                Una forma de trabajar que se puede <span className="text-deep">explicar.</span>
              </>
            }
            description="Prefieren procesos visibles a promesas difíciles de comprobar. Estos principios guían cada intervención."
          />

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
                <Icon name={differential.icon} className="size-5 text-turquoise sm:mt-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-dark border-y border-line-light py-16 lg:py-24" aria-labelledby="enfoque-title">
        <div className="container-shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="enfoque-title"
              inverse
              eyebrow="Enfoque"
              title={
                <>
                  Tres momentos, <span className="text-turquoise">una misma conversación.</span>
                </>
              }
              description="El trabajo técnico también es comunicación. Estos son los momentos que queremos que reconozcas en cada solicitud."
            />
            <p className="mt-8 max-w-lg text-sm leading-6 text-bone/60">
              La información de contacto y la ubicación oficial se encuentran
              pendientes de confirmación y se publican de forma centralizada en
              la página de contacto.
            </p>
          </div>

          <div aria-hidden="true" className="relative mx-auto aspect-[4/3] w-full max-w-lg self-center">
            <div className="spatial-grid absolute inset-0" />
            <div className="spatial-glow absolute left-1/2 top-1/2 size-[65%] -translate-x-1/2 -translate-y-1/2" />
            <div className="spatial-ring absolute inset-[12%]" />
            <div className="spatial-ring absolute inset-[26%]" />
            <div className="absolute left-[6%] top-[10%] w-[74%] border border-line-light bg-night/90 p-5">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-turquoise">
                Paso 01
              </span>
              <p className="mt-2 text-base text-bone">{approachLayers[0].label}</p>
              <p className="mt-2 text-xs leading-5 text-bone/60">
                {approachLayers[0].text}
              </p>
            </div>
            <div className="absolute right-[4%] top-[36%] w-[72%] border border-line-light bg-night/90 p-5">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-turquoise">
                Paso 02
              </span>
              <p className="mt-2 text-base text-bone">{approachLayers[1].label}</p>
              <p className="mt-2 text-xs leading-5 text-bone/60">
                {approachLayers[1].text}
              </p>
            </div>
            <div className="absolute bottom-[7%] left-[12%] w-[70%] border border-turquoise/50 bg-night/90 p-5">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-turquoise">
                Paso 03
              </span>
              <p className="mt-2 text-base text-bone">{approachLayers[2].label}</p>
              <p className="mt-2 text-xs leading-5 text-bone/60">
                {approachLayers[2].text}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-soft py-16 lg:py-20" aria-labelledby="datos-title">
        <div className="container-shell grid gap-8 md:grid-cols-[auto_1fr] md:items-start md:gap-16">
          <h2 id="datos-title" className="text-2xl font-semibold tracking-[-0.03em] text-night">
            Información de la empresa
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Nombre
              </p>
              <p className="mt-2 text-sm text-night">{siteConfig.name}</p>
            </div>
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Ubicación
              </p>
              <p className="mt-2 text-sm text-night">{siteConfig.contact.location}</p>
            </div>
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Horario
              </p>
              <p className="mt-2 text-sm text-night">{siteConfig.contact.schedule}</p>
            </div>
            <div className="border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Tienda
              </p>
              <a
                href={siteConfig.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm text-deep transition-colors hover:text-turquoise"
              >
                Enlace externo
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        eyebrow="Conversemos"
        title="Cuéntanos qué necesitas resolver."
        description="Estamos listos para orientarte sobre el servicio más adecuado según tu caso."
      />
    </main>
  );
}
