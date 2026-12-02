"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { getDictionary } from "@/lib/translations";
import type { Locale } from "@/lib/i18n";

/** Alterna el idioma manteniendo la ruta actual. */
export function LocaleSwitcher({
  locale,
  inverse = false,
}: {
  locale: Locale;
  inverse?: boolean;
}) {
  const pathname = usePathname();
  const copy = getDictionary(locale).nav;
  const targetLocale: Locale = locale === "es" ? "en" : "es";
  const currentPath = pathname.replace(/^\/(?:es|en)(?=\/|$)/, "");
  const href = `/${targetLocale}${currentPath}`;

  return (
    <Link
      href={href}
      hrefLang={targetLocale}
      aria-label={locale === "es" ? copy.switchToEnglish : copy.switchToSpanish}
      title={copy.switchLabel}
      className={cn(
        "inline-flex h-9 min-w-10 items-center justify-center border px-2.5",
        "font-mono text-xs font-semibold uppercase tracking-[0.12em]",
        "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
        inverse
          ? "border-line-light text-ice hover:border-cyan hover:text-cyan"
          : "border-cyan/40 text-cyan hover:border-cyan hover:bg-cyan/10",
      )}
    >
      {targetLocale.toUpperCase()}
    </Link>
  );
}
