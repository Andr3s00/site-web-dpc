import { cn } from "cn";
import type { ReactNode } from "react";

/**
 * Encabezado de sección sobre superficies oscuras. El parámetro `inverse`
 * se conserva por compatibilidad: solo matiza el color de la etiqueta.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  inverse = false,
  className,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  inverse?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <span className={cn("eyebrow", inverse ? "text-cyan" : "text-primary")}>
        {eyebrow}
      </span>
      <h2
        id={id}
        className="mt-5 text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ice sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-muted">{description}</p>
      ) : null}
    </div>
  );
}
