export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export const openGraphLocales: Record<Locale, string> = {
  es: "es_CO",
  en: "en_US",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function resolveLocale(value: string | undefined): Locale {
  return value && isLocale(value) ? value : defaultLocale;
}

/** Devuelve una ruta interna con el prefijo de idioma correspondiente. */
export function localizedPath(locale: Locale, path = "/"): string {
  const normalizedPath =
    path === "/" ? "" : `/${path.replace(/^\/+|\/+$/g, "")}`;

  return `/${locale}${normalizedPath}`;
}

/** Devuelve una URL absoluta con el prefijo de idioma correspondiente. */
export function localizedUrl(
  locale: Locale,
  path: string,
  baseUrl: string,
): string {
  return new URL(localizedPath(locale, path), baseUrl).toString();
}

export function languageAlternates(path: string): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, localizedPath(locale, path)]),
  ) as Record<Locale, string>;
}
