const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://doctordecomputadores.com";

/**
 * Configuración central del sitio corporativo.
 *
 * Los datos de contacto y la URL de la tienda son marcadores de posición.
 * Sustitúyelos aquí cuando la empresa confirme la información oficial.
 */
export const siteConfig = {
  name: "Doctor de Computadores",
  shortName: "DPC",
  description:
    "Empresa de soporte técnico, mantenimiento y soluciones tecnológicas para computadores, portátiles, sistemas y redes. Diagnóstico claro y acompañamiento durante la atención.",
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
  external?: boolean;
};

/** Orden de prioridad comercial: servicios, soporte, contacto y tienda externa. */
export const mainNavigation = [
  { label: "Servicios", href: routes.services, external: false },
  { label: "Soporte", href: routes.support, external: false },
  { label: "Contacto", href: routes.contact, external: false },
  { label: "Tienda externa", href: siteConfig.storeUrl, external: true },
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

export type TrustIndicator = {
  label: string;
  /** `null` hasta que la empresa confirme un dato verificable. */
  value: string | null;
};

/**
 * Espacios preparados para incorporar pruebas sociales reales en la sección
 * de confianza (cifras, casos documentados, certificaciones, testimonios).
 * No se publica ningún valor mientras no esté confirmado: la interfaz solo
 * renderiza los indicadores con `value` distinto de `null`.
 */
export const trustIndicators: readonly TrustIndicator[] = [
  { label: "Equipos atendidos", value: null },
  { label: "Casos documentados", value: null },
  { label: "Certificaciones", value: null },
  { label: "Testimonios", value: null },
];
