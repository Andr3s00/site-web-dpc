import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div className="spatial-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-shell relative py-16 lg:py-24">
        <span className="eyebrow text-deep">{eyebrow}</span>
        <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-night sm:text-5xl lg:text-[3.75rem]">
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
