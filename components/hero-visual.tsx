import Image from "next/image";

import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/translations";

/**
 * Imagen real del entorno de trabajo con una capa espacial muy contenida.
 * El texto accesible del hero explica el servicio; la imagen aporta contexto.
 */
export function HeroVisual({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale);
  const labels = copy.heroVisual;

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-[5/4] w-full overflow-hidden border border-line-light/50 bg-night">
        <Image
          src="/images/hero-workspace.jpg"
          alt={copy.home.heroImageAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 45vw"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-night/80 via-night/15 to-transparent"
        />
        <div aria-hidden="true" className="spatial-grid absolute inset-0 opacity-30" />
        <div
          aria-hidden="true"
          className="spatial-glow absolute left-[42%] top-[38%] size-[62%] -translate-x-1/2 -translate-y-1/2 opacity-70"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 400 320"
          className="absolute inset-0 size-full opacity-70"
          fill="none"
        >
          <circle cx="235" cy="160" r="118" stroke="rgba(24,195,206,0.18)" />
          <circle cx="235" cy="160" r="86" stroke="rgba(24,195,206,0.28)" />
          <circle cx="235" cy="160" r="54" stroke="rgba(24,195,206,0.4)" />
          <path
            d="M235 20v34m0 212v34M75 160h34m212 0h34"
            stroke="rgba(24,195,206,0.35)"
            strokeWidth="1"
          />
          <circle cx="235" cy="160" r="4" fill="#18C3CE" />
        </svg>

        <div
          aria-hidden="true"
          className="absolute left-[4%] top-[16%] w-[40%] border border-line-light bg-night/90 p-3 sm:p-4"
        >
          <div className="spatial-scanline absolute inset-x-0 top-0 h-px" />
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-light">
            {labels.status}
          </p>
          <p className="mt-2 text-xs font-medium text-bone sm:text-sm">
            {labels.stable}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="absolute right-[3%] top-[38%] w-[42%] border border-line-light bg-night/90 p-3 sm:p-4"
        >
          <div className="spatial-scanline absolute inset-x-0 top-0 h-px" />
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-light">
            {labels.diagnostic}
          </p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <span className="font-mono text-2xl text-turquoise sm:text-3xl">
              42%
            </span>
            <span className="pb-1 text-[0.65rem] text-bone/60">{labels.load}</span>
          </div>
          <div className="mt-3 h-1 w-full bg-bone/10">
            <div className="h-full w-[42%] bg-turquoise" />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-[7%] left-[14%] w-[44%] border border-line-light bg-night/90 p-3 sm:p-4"
        >
          <div className="spatial-scanline absolute inset-x-0 top-0 h-px" />
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-light">
            {labels.connectivity}
          </p>
          <p className="mt-2 flex items-center gap-2 text-xs font-medium text-bone sm:text-sm">
            <span className="size-1.5 bg-turquoise" />
            {labels.networkActive}
          </p>
        </div>
      </div>
    </div>
  );
}
