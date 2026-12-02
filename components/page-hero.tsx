import type { ReactNode } from "react";

/**
 * Hero de páginas interiores: superficie oscura con profundidad, rejilla y
 * un código de sección que da identidad propia a cada página.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  code = "DPC",
  index = "01",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  code?: string;
  index?: string;
  children?: ReactNode;
}) {
  return (
    <section className="surface-ice relative overflow-hidden border-b border-line-light/60">
      <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-60" />
      <div className="starfield pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="spatial-glow spatial-glow-cyan absolute -right-24 -top-32 size-[34rem] opacity-70"
      />
      <div
        aria-hidden="true"
        className="spatial-glow spatial-glow-accent absolute -left-40 -bottom-[60%] size-[28rem] opacity-40"
      />
      <div
        aria-hidden="true"
        className="spatial-ring spatial-ring-inverse absolute -right-16 top-10 size-72 opacity-30"
      />
      <div
        aria-hidden="true"
        className="spatial-scanline energy-flow pointer-events-none absolute inset-x-0 bottom-0 h-px"
      />

      <div className="container-shell relative py-16 lg:py-24">
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow text-cyan">{eyebrow}</span>
          <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.24em] text-cyan/60 sm:block">
            {code} / {index}
          </span>
        </div>
        <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-ice sm:text-5xl lg:text-[3.6rem]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
