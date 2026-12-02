import type { IconName } from "@/lib/icons";

export type Differential = {
  number: string;
  title: string;
  description: string;
  icon: IconName;
};

/**
 * Principios de trabajo. Se evitan cifras, años de experiencia,
 * certificaciones y garantías porque aún no han sido confirmados.
 */
export const differentials: readonly Differential[] = [
  {
    number: "01",
    title: "Diagnóstico antes de actuar",
    description:
      "Primero identificamos la causa del síntoma. Así la intervención responde a una necesidad real y no a una suposición.",
    icon: "search",
  },
  {
    number: "02",
    title: "Explicaciones claras",
    description:
      "Cada paso se comunica en lenguaje sencillo para que puedas tomar decisiones con información suficiente.",
    icon: "eye",
  },
  {
    number: "03",
    title: "Soluciones proporcionadas",
    description:
      "Proponemos la alternativa adecuada al equipo y al uso que le das, sin añadir elementos innecesarios.",
    icon: "lightbulb",
  },
  {
    number: "04",
    title: "Verificación final",
    description:
      "Cerramos cada trabajo comprobando que el equipo funcione y dejando recomendaciones para el futuro.",
    icon: "clipboard",
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

/**
 * Recorrido de atención. Los textos son deliberadamente generales: no
 * prometen procedimientos, tiempos ni condiciones comerciales no confirmados.
 */
export const processSteps: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Cuéntanos qué necesitas",
    description:
      "Describe tu problema o necesidad con tus palabras. No hace falta conocer el nombre del servicio.",
  },
  {
    number: "02",
    title: "Evaluamos tu equipo",
    description:
      "Revisamos la situación para identificar qué ocurre y qué alternativas son posibles.",
  },
  {
    number: "03",
    title: "Te presentamos una solución",
    description:
      "Te explicamos el trabajo que se debe realizar y las opciones antes de intervenir.",
  },
  {
    number: "04",
    title: "Resolvemos tu necesidad",
    description:
      "Llevamos a cabo el servicio acordado y comprobamos el resultado.",
  },
];

export type TechnologyCategory = {
  label: string;
  title: string;
  description: string;
  icon: IconName;
};

export const technologyCategories: readonly TechnologyCategory[] = [
  {
    label: "Equipos",
    title: "Computadores y portátiles",
    description:
      "Revisión, mantenimiento y reparación de sistemas que acompañan tu trabajo diario.",
    icon: "laptop",
  },
  {
    label: "Sistema",
    title: "Software y rendimiento",
    description:
      "Orden, actualización y ajustes para que las herramientas respondan mejor.",
    icon: "cpu",
  },
  {
    label: "Conexión",
    title: "Redes y dispositivos",
    description:
      "Conectividad, puntos de acceso y equipos de red organizados según tu espacio.",
    icon: "network",
  },
  {
    label: "Protección",
    title: "Información y respaldo",
    description:
      "Accesos, copias de seguridad y buenas prácticas para cuidar lo que guardas.",
    icon: "shield",
  },
];

export type SupportTopic = {
  question: string;
  answer: string;
};

export const supportTopics: readonly SupportTopic[] = [
  {
    question: "¿Cómo solicito soporte?",
    answer:
      "Escríbenos por WhatsApp o correo electrónico, o llama al número indicado en la página de contacto. Cuéntanos qué equipo tienes y qué está ocurriendo.",
  },
  {
    question: "¿Qué información conviene tener a mano?",
    answer:
      "El tipo de equipo, el sistema que usa, desde cuándo presenta el problema y si hubo cambios recientes. Con eso podemos orientar la primera revisión.",
  },
  {
    question: "¿La atención es remota o presencial?",
    answer:
      "La modalidad se define según el caso y según la disponibilidad confirmada con el equipo. Lo acordamos contigo antes de intervenir.",
  },
  {
    question: "¿Dónde puedo comprar productos tecnológicos?",
    answer:
      "Los productos se ofrecen a través de la tienda externa de Doctor de Computadores. Desde el sitio encontrarás el enlace a esa tienda.",
  },
  {
    question: "¿Cuál es el horario de atención?",
    answer:
      "El horario oficial está pendiente de confirmación. En cuanto esté disponible se publicará en la página de contacto.",
  },
];

export type Problem = {
  id: string;
  /** Servicio real del catálogo al que conecta esta situación. */
  serviceSlug: string;
  icon: IconName;
};

/** Situaciones habituales. El texto localizado vive en `translations.ts`. */
export const problems: readonly Problem[] = [
  { id: "slow", serviceSlug: "optimizacion-y-rendimiento", icon: "gauge" },
  { id: "no-power", serviceSlug: "reparacion-de-equipos", icon: "zap" },
  { id: "faults", serviceSlug: "soporte-tecnico", icon: "wrench" },
  { id: "maintenance", serviceSlug: "mantenimiento-preventivo", icon: "clipboard" },
  { id: "upgrade", serviceSlug: "soporte-tecnico", icon: "cpu" },
  { id: "assistance", serviceSlug: "soporte-tecnico", icon: "headphones" },
];

export type Benefit = {
  id: string;
  icon: IconName;
};

/** Lo que obtiene el cliente. El texto localizado vive en `translations.ts`. */
export const benefits: readonly Benefit[] = [
  { id: "diagnosis", icon: "search" },
  { id: "maintenance", icon: "refresh" },
  { id: "devices", icon: "laptop" },
  { id: "accompaniment", icon: "headphones" },
  { id: "real-needs", icon: "lightbulb" },
];
