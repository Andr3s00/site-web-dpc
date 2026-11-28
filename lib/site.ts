const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://doctordecomputadores.com";

/**
 * Central configuration for the corporate site.
 *
 * The contact details and store URL are intentionally placeholders.
 * Replace them here once the company confirms the real information.
 */
export const siteConfig = {
  name: "Doctor de Computadores",
  shortName: "Doctor de Computadores",
  description:
    "Soporte técnico, mantenimiento, reparación y optimización de computadores y equipos electrónicos. Productos tecnológicos disponibles en nuestra tienda externa.",
  url: rawSiteUrl.replace(/\/$/, ""),
  locale: "es_CO",
  storeUrl:
    process.env.NEXT_PUBLIC_STORE_URL ??
    "https://tienda.doctordecomputadores.com",
  contact: {
    // TODO: reemplazar por los datos oficiales de la empresa.
    phone: "+57 300 000 0000",
    phoneHref: "tel:+573000000000",
    whatsapp: "+57 300 000 0000",
    whatsappHref: "https://wa.me/573000000000",
    email: "contacto@doctordecomputadores.com",
    emailHref: "mailto:contacto@doctordecomputadores.com",
    location: "Ubicación por confirmar",
    schedule: "Horario de atención por confirmar",
    responseNote: "Respondemos en horario de atención.",
  },
} as const;

/** Rutas públicas sin el prefijo de idioma. */
export const routes = {
  home: "/",
  services: "/servicios",
  about: "/nosotros",
  contact: "/contacto",
  support: "/soporte",
  privacy: "/privacidad",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const mainNavigation = [
  { label: "Inicio", href: routes.home },
  { label: "Servicios", href: routes.services },
  { label: "Nosotros", href: routes.about },
  { label: "Contacto", href: routes.contact },
] as const satisfies readonly NavItem[];

export const footerNavigation = [
  { label: "Inicio", href: routes.home },
  { label: "Servicios", href: routes.services },
  { label: "Nosotros", href: routes.about },
  { label: "Soporte", href: routes.support },
  { label: "Contacto", href: routes.contact },
  { label: "Privacidad", href: routes.privacy },
] as const satisfies readonly NavItem[];

export type SocialLink = {
  label: string;
  /**
   * Deja el valor en `null` hasta contar con el perfil oficial.
   * El footer solo renderiza las redes que tengan una URL configurada.
   */
  href: string | null;
};

export const socialLinks: readonly SocialLink[] = [
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
  { label: "TikTok", href: null },
];
