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
      translate="no"
    >
      <span
        className={cn(
          "relative grid size-9 shrink-0 place-items-center border transition-colors",
          inverse ? "border-cyan/50" : "border-cyan/45",
        )}
      >
        <span className="absolute inset-1.5 border border-electric/45" />
        <span
          className={cn(
            "size-2 bg-cyan shadow-[0_0_10px_rgba(0,217,255,0.8)] transition-colors group-hover:bg-energy",
          )}
        />
        <span className="absolute -right-px -top-px size-1.5 bg-energy" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold tracking-[-0.02em] text-ice">
          Doctor de
        </span>
        <span className="text-[0.95rem] font-semibold tracking-[-0.02em] text-ice">
          Computadores
        </span>
      </span>
    </Link>
  );
}
