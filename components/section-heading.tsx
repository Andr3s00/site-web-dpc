import { cn } from "cn";
import type { ReactNode } from "react";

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
      <span className={cn("eyebrow", inverse ? "text-turquoise" : "text-deep")}>
        {eyebrow}
      </span>
      <h2
        id={id}
        className={cn(
          "mt-5 text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-4xl lg:text-[2.75rem]",
          inverse ? "text-bone" : "text-night",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-7",
            inverse ? "text-bone/70" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
