import type { Metadata } from "next";
import { ArrowUpRight, ClipboardCheck } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { ContactChannels } from "@/components/contact-channels";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  return pageMetadata({
    locale: resolveLocale(rawLocale),
    title: "Contacto",
    description:
      "Canales de contacto de Doctor de Computadores para solicitar soporte, consultar servicios o preguntar por la tienda externa.",
    path: routes.contact,
  });
}

const preparationItems = [
  "Tipo de equipo y sistema que utiliza",
  "Desde cuándo presenta el problema",
  "Si hubo cambios recientes",
  "Qué esperas que funcione nuevamente",
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contacto"
        title="Hablemos de tu equipo."
        description="Elige el canal que te resulte más cómodo. Para orientar la primera revisión, conviene describir el equipo y lo que está ocurriendo."
      />

      <section className="bg-background py-16 lg:py-24" aria-labelledby="canales-title">
        <div className="container-shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="canales-title"
              eyebrow="Canales directos"
              title="Escríbenos o llámanos"
              description="Estos son los medios disponibles para iniciar una conversación."
            />
            <div className="mt-10 border-t border-line pt-8">
              <ContactChannels />
            </div>
          </div>

          <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center border border-night/20 text-deep">
                <ClipboardCheck className="size-5" aria-hidden="true" />
              </span>
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Antes de escribir
              </span>
            </div>
            <h2 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-night">
              Qué información ayuda
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-muted">
              No necesitas un diagnóstico previo. Con estos datos podemos
              entender el contexto y hacer preguntas más precisas.
            </p>
            <ul className="mt-8 space-y-4">
              {preparationItems.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-night">
                  <span className="mt-2.5 size-1 shrink-0 bg-turquoise" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-12 border border-line bg-surface p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-deep">
                Tienda externa
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Para consultar productos tecnológicos, visita la tienda oficial
                en su dominio externo.
              </p>
              <ButtonLink
                href={siteConfig.storeUrl}
                variant="outline"
                external
                className="mt-6"
              >
                Ir a la tienda
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-soft py-12" aria-label="Nota de atención">
        <div className="container-shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-night">
            {siteConfig.contact.responseNote}
          </p>
          <p className="text-xs text-muted">
            {siteConfig.contact.location} · {siteConfig.contact.schedule}
          </p>
        </div>
      </section>
    </main>
  );
}
