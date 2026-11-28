"use client";

import { usePathname } from "next/navigation";

import { resolveLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/translations";

export default function Loading() {
  const pathname = usePathname();
  const copy = getDictionary(resolveLocale(pathname.split("/")[1])).loading;

  return (
    <main
      className="container-shell py-20 lg:py-28"
      role="status"
      aria-label={copy.ariaLabel}
    >
      <span className="sr-only">{copy.hidden}</span>
      <div className="skeleton h-3 w-36" />
      <div className="skeleton mt-8 h-12 w-full max-w-2xl" />
      <div className="skeleton mt-4 h-12 w-full max-w-xl" />
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <div className="skeleton h-28" />
        <div className="skeleton h-28" />
        <div className="skeleton h-28" />
      </div>
    </main>
  );
}
