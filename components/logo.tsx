import Link from "next/link";

import { cn } from "cn";

import { localizedPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/translations";

export function Logo({
  locale,
  inverse = false,
  className,
}: {
  locale: Locale;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={localizedPath(locale)}
      className={cn(
        "group inline-flex items-center gap-3 rounded-sm focus-visible:outline-offset-4",
        className,
      )}
      aria-label={getDictionary(locale).nav.homeAriaLabel}
    >
      <span
        className={cn(
          "relative grid size-9 shrink-0 place-items-center border",
          inverse ? "border-line-light" : "border-night/25",
        )}
      >
        <span
          className={cn(
            "absolute inset-1.5 border",
            inverse ? "border-line-light/70" : "border-night/15",
          )}
        />
        <span className="size-2 bg-turquoise" />
        <span className="absolute -right-px -top-px size-1.5 bg-turquoise" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[0.95rem] font-semibold tracking-[-0.02em]",
            inverse ? "text-bone" : "text-night",
          )}
        >
          Doctor de
        </span>
        <span
          className={cn(
            "text-[0.95rem] font-semibold tracking-[-0.02em]",
            inverse ? "text-bone" : "text-night",
          )}
        >
          Computadores
        </span>
      </span>
    </Link>
  );
}
