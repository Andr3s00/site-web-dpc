import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

type PrivacyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  return {
    ...pageMetadata({
      locale: resolveLocale(rawLocale),
      title: "Privacidad",
      description:
        "Información sobre el tratamiento de datos en el sitio de Doctor de Computadores mientras se publica la política oficial.",
      path: routes.privacy,
    }),
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Privacidad"
        description="Esta sección presenta la información disponible mientras se publica el documento legal oficial de Doctor de Computadores."
      />

      <section className="bg-background py-16 lg:py-24" aria-labelledby="privacidad-title">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <h2
            id="privacidad-title"
            className="text-2xl font-semibold tracking-[-0.03em] text-night"
          >
            Estado de este documento
          </h2>
          <div className="max-w-2xl space-y-6 text-sm leading-7 text-muted">
            <p>
              La política de privacidad definitiva está pendiente de revisión y
              publicación. Este sitio no incluye formularios de captura de
              datos, procesamiento de pagos ni sistemas de análisis propios.
            </p>
            <p>
              Los enlaces de contacto abren tu aplicación de correo electrónico
              o WhatsApp. La información que decidas compartir por esos canales
              queda sujeta a las condiciones de las plataformas que utilices.
            </p>
            <p>
              Para consultas relacionadas con este sitio, puedes escribir a{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="text-deep underline decoration-turquoise/60 underline-offset-4 transition-colors hover:text-turquoise"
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
