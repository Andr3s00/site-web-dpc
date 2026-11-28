"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { defaultLocale, localizedPath } from "@/lib/i18n";
import { routes } from "@/lib/site";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="surface-dark flex flex-1 items-center" role="alert">
      <div className="container-shell py-20 lg:py-28">
        <span className="eyebrow text-turquoise">Error inesperado</span>
        <h1 className="mt-7 max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-bone sm:text-5xl">
          No pudimos cargar esta sección.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-bone/70">
          Intenta nuevamente. Si el problema continúa, puedes volver al inicio
          o escribirnos por uno de los canales de contacto.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-turquoise px-6 text-sm font-semibold text-night transition-colors hover:bg-turquoise/85"
          >
            Reintentar
            <RefreshCw className="size-4" aria-hidden="true" />
          </button>
          <ButtonLink
            href={localizedPath(defaultLocale, routes.home)}
            variant="inverse"
            size="lg"
          >
            Volver al inicio
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
