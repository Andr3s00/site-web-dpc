/**
 * Servicios ofrecidos por Doctor de Computadores.
 *
 * Las descripciones son deliberadamente generales: no incluyen precios,
 * garantías, marcas, tiempos de respuesta ni credenciales no confirmadas.
 */

import type { IconName } from "@/lib/icons";

export type ServiceIcon = IconName;

export type Service = {
  slug: string;
  title: string;
  category: string;
  icon: ServiceIcon;
  shortDescription: string;
  description: string;
  highlights: readonly string[];
  includes: readonly string[];
  typicalCases: readonly string[];
};

export const services: readonly Service[] = [
  {
    slug: "soporte-tecnico",
    title: "Soporte técnico",
    category: "Atención y diagnóstico",
    icon: "headphones",
    shortDescription:
      "Acompañamiento para resolver incidencias, dudas de uso y problemas recurrentes con tus equipos.",
    description:
      "El soporte técnico se enfoca en entender qué está ocurriendo, identificar la causa y acompañarte en la solución. Ya sea una falla puntual o una dificultad que se repite, el objetivo es dejar el equipo en una condición de uso clara y estable.",
    highlights: [
      "Diagnóstico guiado del problema",
      "Explicación en lenguaje comprensible",
      "Recomendaciones según el caso",
    ],
    includes: [
      "Revisión del estado general del equipo",
      "Identificación de errores y síntomas",
      "Orientación sobre el uso correcto",
      "Sugerencias de prevención",
    ],
    typicalCases: [
      "El computador no enciende o se apaga de forma inesperada",
      "Aplicaciones que se cierran o responden lentamente",
      "Dudas sobre configuración y uso diario",
    ],
  },
  {
    slug: "mantenimiento-preventivo",
    title: "Mantenimiento preventivo",
    category: "Cuidado de equipos",
    icon: "clipboard",
    shortDescription:
      "Revisiones periódicas para detectar desgaste, acumulación de suciedad y riesgos antes de que se conviertan en fallas.",
    description:
      "Un mantenimiento preventivo permite conocer el estado real del equipo y tomar decisiones informadas. La revisión se centra en los componentes, la ventilación, el almacenamiento y la configuración general del sistema.",
    highlights: [
      "Revisión física y de componentes",
      "Limpieza interna adecuada",
      "Verificación del sistema",
    ],
    includes: [
      "Inspección de carcasa, puertos y ventilación",
      "Limpieza interna y retiro de polvo",
      "Revisión de temperatura y rendimiento",
      "Informe de hallazgos y recomendaciones",
    ],
    typicalCases: [
      "Equipos que se calientan o hacen ruido",
      "Rendimiento menor al esperado",
      "Preparación antes de un periodo de uso intensivo",
    ],
  },
  {
    slug: "reparacion-de-equipos",
    title: "Reparación de computadores y portátiles",
    category: "Cuidado de equipos",
    icon: "wrench",
    shortDescription:
      "Evaluación y reparación de fallas en computadores de escritorio y portátiles, con foco en la causa del problema.",
    description:
      "Cuando un equipo falla, lo importante es determinar qué componente o configuración está detrás del síntoma. El proceso combina pruebas, revisión física y verificación final para que la reparación tenga sentido y no sea solo una solución temporal.",
    highlights: [
      "Pruebas antes de intervenir",
      "Diagnóstico de la causa",
      "Verificación después de la reparación",
    ],
    includes: [
      "Pruebas de encendido y componentes",
      "Revisión de conexiones y puertos",
      "Corrección o sustitución según el diagnóstico",
      "Comprobación final de funcionamiento",
    ],
    typicalCases: [
      "Pantalla, teclado o batería con fallas",
      "Problemas de arranque del sistema",
      "Conectores y puertos que no responden",
    ],
  },
  {
    slug: "optimizacion-y-rendimiento",
    title: "Optimización y rendimiento",
    category: "Atención y diagnóstico",
    icon: "gauge",
    shortDescription:
      "Ajustes para que el equipo responda mejor en las tareas de todos los días, sin cambiar lo que ya funciona.",
    description:
      "La optimización busca eliminar cuellos de botella, ordenar procesos innecesarios y ajustar la configuración del sistema. El trabajo se hace con criterio: solo se modifican los elementos que tienen un impacto real en el uso cotidiano.",
    highlights: [
      "Medición antes y después",
      "Limpieza de procesos innecesarios",
      "Ajustes enfocados en tu uso",
    ],
    includes: [
      "Revisión de inicio y programas en segundo plano",
      "Liberación de espacio y organización",
      "Ajustes de configuración del sistema",
      "Comprobación de rendimiento",
    ],
    typicalCases: [
      "Inicio lento del sistema",
      "Poca capacidad de almacenamiento disponible",
      "Aplicaciones que consumen demasiados recursos",
    ],
  },
  {
    slug: "redes-y-conectividad",
    title: "Redes y conectividad",
    category: "Infraestructura tecnológica",
    icon: "network",
    shortDescription:
      "Diseño, revisión y ajuste de redes para que la conexión sea estable y comprensible en cada espacio de trabajo.",
    description:
      "Una red confiable depende de una buena distribución, una configuración coherente y una revisión periódica. Este servicio aborda desde la conectividad básica hasta la organización de puntos de acceso y equipos de red.",
    highlights: [
      "Mapa claro de la red",
      "Configuración ordenada",
      "Pruebas de conectividad",
    ],
    includes: [
      "Levantamiento de puntos de red y dispositivos",
      "Revisión de router, switch y puntos de acceso",
      "Ajuste de nombres, contraseñas y segmentación",
      "Pruebas de conexión y cobertura",
    ],
    typicalCases: [
      "Caídas intermitentes de internet",
      "Zonas con poca señal inalámbrica",
      "Dificultad para compartir recursos en la red",
    ],
  },
  {
    slug: "seguridad-y-respaldo",
    title: "Seguridad digital y respaldo",
    category: "Infraestructura tecnológica",
    icon: "shield",
    shortDescription:
      "Medidas prácticas para proteger información y mantener copias de seguridad que realmente puedan recuperarse.",
    description:
      "La seguridad digital no tiene por qué ser complicada. Se trata de ordenar accesos, mantener el sistema actualizado y contar con copias de seguridad verificadas. El objetivo es reducir riesgos y saber qué hacer si algo sale mal.",
    highlights: [
      "Revisión de accesos y permisos",
      "Copias de seguridad verificadas",
      "Recomendaciones de uso seguro",
    ],
    includes: [
      "Revisión de usuarios y contraseñas",
      "Verificación de actualizaciones del sistema",
      "Configuración de copias de seguridad",
      "Prueba de recuperación de archivos",
    ],
    typicalCases: [
      "Mensajes sospechosos o intentos de suplantación",
      "Pérdida reciente de archivos",
      "Equipos compartidos por varias personas",
    ],
  },
];

export const serviceCategories = [
  {
    number: "01",
    title: "Atención y diagnóstico",
    description:
      "Servicios para entender el problema, mejorar el rendimiento y acompañar el uso diario de la tecnología.",
    slugs: ["soporte-tecnico", "optimizacion-y-rendimiento"],
  },
  {
    number: "02",
    title: "Cuidado de equipos",
    description:
      "Revisiones y reparaciones enfocadas en mantener computadores y portátiles en buen estado.",
    slugs: ["mantenimiento-preventivo", "reparacion-de-equipos"],
  },
  {
    number: "03",
    title: "Infraestructura tecnológica",
    description:
      "Redes, conectividad y protección de la información para entornos de trabajo más ordenados.",
    slugs: ["redes-y-conectividad", "seguridad-y-respaldo"],
  },
] as const;

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesBySlugs(slugs: readonly string[]): Service[] {
  return slugs.flatMap((slug) => {
    const service = getServiceBySlug(slug);
    return service ? [service] : [];
  });
}
