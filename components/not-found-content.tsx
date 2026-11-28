"use client";

import { usePathname } from "next/navigation";

import { NotFoundView } from "@/components/not-found-view";
import { resolveLocale, type Locale } from "@/lib/i18n";

/** Obtiene el idioma de la ruta para las 404 que se renderizan dentro de un layout. */
export function NotFoundContent({ locale }: { locale?: Locale }) {
  const pathname = usePathname() ?? "";

  return (
    <NotFoundView locale={locale ?? resolveLocale(pathname.split("/")[1])} />
  );
}
