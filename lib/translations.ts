import {
  benefits,
  problems,
  type Benefit,
  type Differential,
  type Problem,
  type ProcessStep,
  type SupportTopic,
  type TechnologyCategory,
} from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { serviceCategories, services, type Service } from "@/lib/services";

/**
 * Copys del sitio en ambos idiomas. El contenido sigue siendo prudente y
 * verificable: no añade datos comerciales, plazos, garantías ni credenciales.
 */
const translations = {
  es: {
    site: {
      name: "Doctor de Computadores",
      description:
        "Empresa de soporte técnico, mantenimiento y soluciones tecnológicas. Diagnóstico, reparación, optimización y redes con explicaciones claras.",
      footerDescription:
        "Soluciones tecnológicas enfocadas en el diagnóstico claro, el mantenimiento de equipos y la continuidad de tu trabajo.",
      footerSiteLabel: "Sitio",
      footerContactLabel: "Contacto",
      copyright: "Todos los derechos reservados.",
      contactPending: "Información de contacto pendiente de confirmación.",
      skipLink: "Saltar al contenido",
      externalStore: "Visitar la tienda externa",
      contact: {
        emailLabel: "Correo electrónico",
        phoneLabel: "Teléfono",
        whatsappLabel: "WhatsApp",
        locationLabel: "Ubicación",
        scheduleLabel: "Horario",
        location: "Ubicación por confirmar",
        schedule: "Horario de atención por confirmar",
        responseNote: "Respondemos en horario de atención.",
      },
    },
    nav: {
      main: ["Servicios", "Soporte", "Contacto", "Tienda externa"],
      footer: [
        "Inicio",
        "Servicios",
        "Nosotros",
        "Soporte",
        "Contacto",
        "Privacidad",
      ],
      ariaMain: "Navegación principal",
      ariaMobile: "Navegación móvil",
      ariaFooter: "Enlaces del pie de página",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú",
      menuTitle: "Menú",
      menuDescription: "Enlaces principales de Doctor de Computadores.",
      breadcrumb: "Ruta de navegación",
      switchLabel: "Cambiar idioma",
      switchToEnglish: "Ver sitio en inglés",
      switchToSpanish: "Ver sitio en español",
      currentLanguage: "Idioma actual: español",
      homeAriaLabel: "Doctor de Computadores — ir al inicio",
    },
    actions: {
      requestSupport: "Solicitar soporte",
      exploreServices: "Explorar servicios",
      viewAllServices: "Ver todos los servicios",
      seeDetail: "Ver detalle",
      goToContact: "Ir a contacto",
      contactUs: "Contactar con nosotros",
      goToStore: "Ir a la tienda",
      externalStore: "Tienda externa",
      viewServices: "Ver servicios",
      talkToTeam: "Hablar con el equipo",
      sendMessage: "Enviar un mensaje",
      reviewCatalog: "Revisar el catálogo de servicios",
      viewCatalog: "Ver el catálogo",
      howToRequestSupport: "Cómo solicitar soporte",
      retry: "Reintentar",
      backHome: "Volver al inicio",
    },
    common: {
      home: "Inicio",
      services: "Servicios",
      about: "Nosotros",
      contact: "Contacto",
      support: "Soporte",
      privacy: "Privacidad",
      legal: "Legal",
    },
    metadata: {
      homeTitle: "Soporte técnico y soluciones tecnológicas",
      homeDescription:
        "Doctor de Computadores es una empresa de soporte, mantenimiento y soluciones tecnológicas. Diagnóstico, reparación, optimización, redes y seguridad digital.",
      servicesTitle: "Servicios",
      servicesDescription:
        "Conoce los servicios de soporte técnico, mantenimiento, reparación, optimización, redes y seguridad digital de Doctor de Computadores.",
      aboutTitle: "Nosotros",
      aboutDescription:
        "Conoce el enfoque de Doctor de Computadores: diagnóstico claro, explicaciones comprensibles y verificaciones antes de cerrar cada trabajo.",
      contactTitle: "Contacto",
      contactDescription:
        "Canales de contacto de Doctor de Computadores para solicitar soporte, consultar servicios o preguntar por la tienda externa.",
      supportTitle: "Soporte",
      supportDescription:
        "Cómo solicitar soporte técnico, qué información preparar y cómo se desarrolla la atención en Doctor de Computadores.",
      privacyTitle: "Privacidad",
      privacyDescription:
        "Información sobre el tratamiento de datos en el sitio de Doctor de Computadores mientras se publica la política oficial.",
      rootTitle: "Soporte y soluciones tecnológicas",
      keywords: [
        "soporte técnico",
        "mantenimiento de computadores",
        "reparación de portátiles",
        "optimización de equipos",
        "redes y conectividad",
        "Doctor de Computadores",
      ],
      serviceNotFound: "Servicio no encontrado",
      notFoundTitle: "Página no encontrada",
      notFoundDescription: "La página que buscas no existe o cambió de ubicación.",
    },
    home: {
      eyebrow: "Soporte · Mantenimiento · Soluciones",
      title: "Tu tecnología merece funcionar al máximo.",
      description:
        "Soluciones tecnológicas, mantenimiento y soporte especializado para que tus equipos siempre estén a la altura de lo que necesitas.",
      heroNote:
        "Somos una empresa de servicios: diagnosticamos, mantenemos y acompañamos la tecnología que usas cada día.",
      heroImageAlt:
        "Portátil sobre una superficie de trabajo con una interfaz de diagnóstico superpuesta.",
      pillars: [
        {
          label: "Soporte especializado",
          text: "Atención para incidencias y dudas de uso.",
        },
        {
          label: "Mantenimiento",
          text: "Revisiones para cuidar tus equipos.",
        },
        {
          label: "Soluciones tecnológicas",
          text: "Optimización, redes y respaldo.",
        },
      ],
      trust: {
        eyebrow: "Confianza",
        title: "Capacidades reales, explicadas sin rodeos.",
        description:
          "No publicamos cifras ni credenciales que no estén confirmadas. Esto es lo que hoy podemos decir con certeza: los equipos que atendemos y los servicios que ofrecemos.",
        equipmentLabel: "Equipos que atendemos",
        solutionsLabel: "Áreas de solución",
        servicesLabel: "Servicios disponibles",
        note: "Los indicadores verificables y los testimonios se incorporarán cuando la empresa los confirme.",
      },
      problem: {
        eyebrow: "El problema",
        title: "¿Problemas con tu equipo?",
        description:
          "Un equipo lento, una falla repentina o una duda sobre qué actualizar. No necesitas llegar con un diagnóstico: describe lo que ocurre y conéctalo con el servicio que puede ayudarte.",
        listLabel: "Situaciones frecuentes",
        serviceLabel: "Servicio relacionado",
        resolution: "No te preocupes, tenemos la solución.",
        note: "Si tu caso no aparece aquí, también puedes consultarnos directamente.",
        items: [
          { title: "El computador funciona lento." },
          { title: "Un equipo dejó de encender." },
          { title: "El dispositivo presenta fallos." },
          { title: "Necesita mantenimiento." },
          { title: "No sabes qué componente actualizar." },
          { title: "Requieres asistencia técnica." },
        ],
      },
      benefits: {
        eyebrow: "Beneficios",
        title: "Lo que obtienes al trabajar con nosotros.",
        description:
          "Un servicio de tecnología se mide por la claridad con la que se diagnostica y por lo bien que se explica. Esto es lo que encontrarás en cada solicitud.",
        diagramLabel: "Enfoque de servicio",
        diagramCaption: "Entender · Explicar · Resolver",
        items: [
          {
            title: "Diagnóstico y orientación técnica",
            description:
              "Identificamos la causa antes de proponer una intervención y explicamos las opciones en lenguaje claro.",
          },
          {
            title: "Mantenimiento y optimización",
            description:
              "Revisiones y ajustes para que los equipos se mantengan en buen estado y respondan mejor en el uso diario.",
          },
          {
            title: "Soluciones para diferentes dispositivos",
            description:
              "Computadores, portátiles, sistemas y redes: cada caso se aborda según el equipo y su contexto.",
          },
          {
            title: "Acompañamiento durante la atención",
            description:
              "Sabes en qué momento está tu solicitud y qué se propone antes de realizar cualquier trabajo.",
          },
          {
            title: "Atención enfocada en necesidades reales",
            description:
              "Priorizamos lo que el equipo necesita, sin añadir elementos innecesarios.",
          },
        ],
      },
      how: {
        eyebrow: "Proceso de atención",
        title: "¿Cómo funciona?",
        description:
          "Un recorrido sencillo para que sepas qué ocurre en cada momento de tu solicitud.",
        note: "El recorrido se adapta a cada caso; estos son los momentos principales.",
        cta: "Cómo solicitar soporte",
      },
      faq: {
        eyebrow: "Preguntas frecuentes",
        title: "Antes de escribirnos.",
        description:
          "Respuestas claras y prudentes. Cuando falte información comercial, te invitamos a consultar directamente.",
        note: "¿Tu situación no aparece aquí?",
        items: [
          {
            question: "¿Qué equipos pueden recibir mantenimiento o reparación?",
            answer:
              "Atendemos computadores de escritorio y portátiles, y revisamos software, rendimiento y conectividad. Si tienes otro dispositivo, consúltanos y te confirmamos si podemos ayudarte.",
          },
          {
            question: "¿Cómo puedo solicitar soporte técnico?",
            answer:
              "Puedes escribirnos por WhatsApp o correo electrónico, o llamarnos. En la página de soporte también encontrarás qué información conviene tener a mano.",
          },
          {
            question: "¿Puedo consultar por un problema antes de llevar mi equipo?",
            answer:
              "Sí. Puedes describir lo que ocurre antes de llevar el equipo; con esa información orientamos la primera revisión.",
          },
          {
            question: "¿Realizan mantenimiento preventivo?",
            answer:
              "Sí, el mantenimiento preventivo es uno de nuestros servicios. Consúltanos para conocer su alcance según tu equipo.",
          },
          {
            question: "¿También venden computadores y accesorios?",
            answer:
              "Los productos tecnológicos se ofrecen en nuestra tienda externa. Este sitio está enfocado en servicios de soporte, mantenimiento y soluciones tecnológicas.",
          },
          {
            question: "¿Cómo puedo conocer el costo de un servicio?",
            answer:
              "Depende del servicio y del caso. Escríbenos describiendo el equipo y la situación para recibir orientación; la información comercial se confirma directamente.",
          },
        ],
      },
      finalCta: {
        eyebrow: "Siguiente paso",
        title: "Tu tecnología merece estar en buenas manos.",
        description:
          "Estamos aquí para ayudarte a encontrar la solución que necesitas.",
        channelsLabel: "Canales directos",
      },
    },
    heroVisual: {
      status: "Estado",
      statusValue: "Equipo en revisión",
      diagnostic: "Diagnóstico",
      diagnosticValue: "Identificando la causa",
      support: "Soporte",
      supportValue: "Atención especializada",
      caption: "Soporte · Mantenimiento · Reparación",
    },
    servicesPage: {
      eyebrow: "Servicios",
      title: "Soluciones para cada capa de tu tecnología.",
      description:
        "Revisamos equipos, sistemas y conexiones con un mismo criterio: entender el contexto antes de intervenir y explicar las opciones con claridad.",
      catalogEyebrow: "Catálogo",
      catalogTitle: "Servicios disponibles",
      catalogDescription:
        "Cada enlace abre una ficha con el alcance del servicio, los casos habituales y el tipo de trabajo que se realiza.",
      organizationEyebrow: "Organización",
      organizationTitle: "Tres áreas, un mismo enfoque",
      ctaEyebrow: "¿No sabes por dónde empezar?",
      ctaTitle: "Describe el problema y lo orientamos.",
      ctaDescription:
        "No necesitas tener claro el nombre del servicio. Cuéntanos qué ocurre y desde cuándo, y ayudamos a identificar por dónde empezar.",
    },
    servicePage: {
      includes: "Qué incluye",
      approach: "Enfoque",
      typicalCases: "Casos habituales",
      methodEyebrow: "Método",
      methodTitle: "Cómo abordamos este servicio",
      relatedTitle: "Otros servicios",
      ctaEyebrow: "Solicitar este servicio",
      ctaTitlePrefix: "¿Necesitas ayuda con",
      ctaDescription:
        "Cuéntanos qué sucede y qué equipo está involucrado. Con esa información podemos orientar el siguiente paso.",
    },
    about: {
      eyebrow: "Nosotros",
      title: "Tecnología comprensible, decisiones mejor informadas.",
      description:
        "Doctor de Computadores se enfoca en acompañar el uso de la tecnología con un criterio simple: entender el problema, explicar las alternativas y verificar el resultado.",
      principlesEyebrow: "Principios",
      principlesTitleLead: "Una forma de trabajar que se puede",
      principlesTitleAccent: "explicar.",
      principlesDescription:
        "Prefieren procesos visibles a promesas difíciles de comprobar. Estos principios guían cada intervención.",
      approachEyebrow: "Enfoque",
      approachTitleLead: "Tres momentos,",
      approachTitleAccent: "una misma conversación.",
      approachDescription:
        "El trabajo técnico también es comunicación. Estos son los momentos que queremos que reconozcas en cada solicitud.",
      pendingNote:
        "La información de contacto y la ubicación oficial se encuentran pendientes de confirmación y se publican de forma centralizada en la página de contacto.",
      imageAlt:
        "Componentes de computador y herramientas organizadas en un espacio de trabajo.",
      steps: [
        {
          label: "Observar",
          text: "Leer los síntomas y revisar el equipo antes de actuar.",
        },
        {
          label: "Explicar",
          text: "Compartir lo encontrado y las opciones disponibles.",
        },
        {
          label: "Verificar",
          text: "Comprobar el resultado y dejar recomendaciones claras.",
        },
      ],
      stepPrefix: "Paso",
      infoTitle: "Información de la empresa",
      infoName: "Nombre",
      infoLocation: "Ubicación",
      infoSchedule: "Horario",
      infoStore: "Tienda",
      infoStoreLink: "Enlace externo",
      ctaEyebrow: "Conversemos",
      ctaTitle: "Cuéntanos qué necesitas resolver.",
      ctaDescription:
        "Estamos listos para orientarte sobre el servicio más adecuado según tu caso.",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos de tu equipo.",
      description:
        "Elige el canal que te resulte más cómodo. Para orientar la primera revisión, conviene describir el equipo y lo que está ocurriendo.",
      channelsEyebrow: "Canales directos",
      channelsTitle: "Escríbenos o llámanos",
      channelsDescription:
        "Estos son los medios disponibles para iniciar una conversación.",
      beforeLabel: "Antes de escribir",
      helpTitle: "Qué información ayuda",
      helpDescription:
        "No necesitas un diagnóstico previo. Con estos datos podemos entender el contexto y hacer preguntas más precisas.",
      preparation: [
        "Tipo de equipo y sistema que utiliza",
        "Desde cuándo presenta el problema",
        "Si hubo cambios recientes",
        "Qué esperas que funcione nuevamente",
      ],
      storeTitle: "Tienda externa",
      storeDescription:
        "Para consultar productos tecnológicos, visita la tienda oficial en su dominio externo.",
      attentionLabel: "Nota de atención",
    },
    support: {
      eyebrow: "Soporte",
      title: "Primero, entendamos el problema.",
      description:
        "Esta página reúne lo que necesitas saber para iniciar una solicitud: por dónde escribir, qué datos preparar y cómo se organiza la atención.",
      faqEyebrow: "Preguntas frecuentes",
      faqTitle: "Antes de escribirnos",
      faqDescription:
        "Si tu situación no aparece aquí, puedes describirla directamente por cualquiera de los canales de contacto.",
      flowEyebrow: "Atención",
      flowTitle: "Cómo se organiza una solicitud",
      ctaEyebrow: "Soporte técnico",
      ctaTitle: "Estamos listos para ayudarte.",
      ctaDescription:
        "Cuéntanos qué ocurre con tu equipo y te orientaremos sobre los siguientes pasos.",
    },
    privacy: {
      eyebrow: "Legal",
      title: "Privacidad",
      description:
        "Esta sección presenta la información disponible mientras se publica el documento legal oficial de Doctor de Computadores.",
      statusTitle: "Estado de este documento",
      paragraphs: [
        "La política de privacidad definitiva está pendiente de revisión y publicación. Este sitio no incluye formularios de captura de datos, procesamiento de pagos ni sistemas de análisis propios.",
        "Los enlaces de contacto abren tu aplicación de correo electrónico o WhatsApp. La información que decidas compartir por esos canales queda sujeta a las condiciones de las plataformas que utilices.",
      ],
      contactPrefix: "Para consultas relacionadas con este sitio, puedes escribir a",
    },
    cta: {
      eyebrow: "Contacto",
      title: "Cuéntanos qué está pasando.",
      description:
        "Escribe por tu canal preferido y describe el equipo y el problema. Con esa información podemos orientar la primera revisión.",
      contactButton: "Solicitar soporte",
      storeButton: "Tienda externa",
      channelsLabel: "Canales de atención",
    },
    notFound: {
      eyebrow: "Error 404",
      title: "Esta página no existe.",
      description:
        "Es posible que la dirección haya cambiado o que el enlace no sea correcto. Puedes volver al inicio o revisar el catálogo de servicios.",
      routesTitle: "Rutas disponibles",
    },
    error: {
      eyebrow: "Error inesperado",
      title: "No pudimos cargar esta sección.",
      description:
        "Intenta nuevamente. Si el problema continúa, puedes volver al inicio o escribirnos por uno de los canales de contacto.",
    },
    loading: {
      ariaLabel: "Cargando contenido",
      hidden: "Cargando contenido…",
    },
    differentials: [
      {
        title: "Diagnóstico antes de actuar",
        description:
          "Primero identificamos la causa del síntoma. Así la intervención responde a una necesidad real y no a una suposición.",
      },
      {
        title: "Explicaciones claras",
        description:
          "Cada paso se comunica en lenguaje sencillo para que puedas tomar decisiones con información suficiente.",
      },
      {
        title: "Soluciones proporcionadas",
        description:
          "Proponemos la alternativa adecuada al equipo y al uso que le das, sin añadir elementos innecesarios.",
      },
      {
        title: "Verificación final",
        description:
          "Cerramos cada trabajo comprobando que el equipo funcione y dejando recomendaciones para el futuro.",
      },
    ],
    processSteps: [
      {
        title: "Cuéntanos qué necesitas",
        description:
          "Describe tu problema o necesidad con tus palabras. No hace falta conocer el nombre del servicio.",
      },
      {
        title: "Evaluamos tu equipo",
        description:
          "Revisamos la situación para identificar qué ocurre y qué alternativas son posibles.",
      },
      {
        title: "Te presentamos una solución",
        description:
          "Te explicamos el trabajo que se debe realizar y las opciones antes de intervenir.",
      },
      {
        title: "Resolvemos tu necesidad",
        description:
          "Llevamos a cabo el servicio acordado y comprobamos el resultado.",
      },
    ],
    technologyCategories: [
      {
        label: "Equipos",
        title: "Computadores y portátiles",
        description:
          "Revisión, mantenimiento y reparación de sistemas que acompañan tu trabajo diario.",
      },
      {
        label: "Sistema",
        title: "Software y rendimiento",
        description:
          "Orden, actualización y ajustes para que las herramientas respondan mejor.",
      },
      {
        label: "Conexión",
        title: "Redes y dispositivos",
        description:
          "Conectividad, puntos de acceso y equipos de red organizados según tu espacio.",
      },
      {
        label: "Protección",
        title: "Información y respaldo",
        description:
          "Accesos, copias de seguridad y buenas prácticas para cuidar lo que guardas.",
      },
    ],
    supportTopics: [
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
    ],
    serviceCategories: [
      {
        title: "Atención y diagnóstico",
        description:
          "Servicios para entender el problema, mejorar el rendimiento y acompañar el uso diario de la tecnología.",
      },
      {
        title: "Cuidado de equipos",
        description:
          "Revisiones y reparaciones enfocadas en mantener computadores y portátiles en buen estado.",
      },
      {
        title: "Infraestructura tecnológica",
        description:
          "Redes, conectividad y protección de la información para entornos de trabajo más ordenados.",
      },
    ],
    services: [
      {
        title: "Soporte técnico",
        category: "Atención y diagnóstico",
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
        title: "Mantenimiento preventivo",
        category: "Cuidado de equipos",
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
        title: "Reparación de computadores y portátiles",
        category: "Cuidado de equipos",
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
        title: "Optimización y rendimiento",
        category: "Atención y diagnóstico",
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
        title: "Redes y conectividad",
        category: "Infraestructura tecnológica",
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
        title: "Seguridad digital y respaldo",
        category: "Infraestructura tecnológica",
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
    ],
  },
  en: {
    site: {
      name: "Doctor de Computadores",
      description:
        "A technical support, maintenance and technology solutions company. Diagnosis, repair, optimization and networks explained clearly.",
      footerDescription:
        "Technology solutions focused on clear diagnosis, equipment maintenance and continuity of your work.",
      footerSiteLabel: "Site",
      footerContactLabel: "Contact",
      copyright: "All rights reserved.",
      contactPending: "Contact information pending confirmation.",
      skipLink: "Skip to content",
      externalStore: "Visit the external store",
      contact: {
        emailLabel: "Email",
        phoneLabel: "Phone",
        whatsappLabel: "WhatsApp",
        locationLabel: "Location",
        scheduleLabel: "Hours",
        location: "Location to be confirmed",
        schedule: "Business hours to be confirmed",
        responseNote: "We respond during business hours.",
      },
    },
    nav: {
      main: ["Services", "Support", "Contact", "External store"],
      footer: [
        "Home",
        "Services",
        "About",
        "Support",
        "Contact",
        "Privacy",
      ],
      ariaMain: "Main navigation",
      ariaMobile: "Mobile navigation",
      ariaFooter: "Footer links",
      openMenu: "Open navigation menu",
      closeMenu: "Close menu",
      menuTitle: "Menu",
      menuDescription: "Main links for Doctor de Computadores.",
      breadcrumb: "Breadcrumb",
      switchLabel: "Change language",
      switchToEnglish: "View site in English",
      switchToSpanish: "View site in Spanish",
      currentLanguage: "Current language: English",
      homeAriaLabel: "Doctor de Computadores — go to home",
    },
    actions: {
      requestSupport: "Request support",
      exploreServices: "Explore services",
      viewAllServices: "View all services",
      seeDetail: "View details",
      goToContact: "Go to contact",
      contactUs: "Contact us",
      goToStore: "Go to store",
      externalStore: "External store",
      viewServices: "View services",
      talkToTeam: "Talk to the team",
      sendMessage: "Send a message",
      reviewCatalog: "Review the service catalog",
      viewCatalog: "View the catalog",
      howToRequestSupport: "How to request support",
      retry: "Try again",
      backHome: "Back to home",
    },
    common: {
      home: "Home",
      services: "Services",
      about: "About",
      contact: "Contact",
      support: "Support",
      privacy: "Privacy",
      legal: "Legal",
    },
    metadata: {
      homeTitle: "Technical support and technology solutions",
      homeDescription:
        "Doctor de Computadores is a support, maintenance and technology solutions company. Diagnosis, repair, optimization, networks and digital security.",
      servicesTitle: "Services",
      servicesDescription:
        "Explore support, maintenance, repair, optimization, network and digital security services from Doctor de Computadores.",
      aboutTitle: "About us",
      aboutDescription:
        "Learn about the approach of Doctor de Computadores: clear diagnosis, understandable explanations and verification before closing each job.",
      contactTitle: "Contact",
      contactDescription:
        "Contact channels for Doctor de Computadores to request support, ask about services or inquire about the external store.",
      supportTitle: "Support",
      supportDescription:
        "How to request technical support, what information to prepare and how support is organized at Doctor de Computadores.",
      privacyTitle: "Privacy",
      privacyDescription:
        "Information about data handling on the Doctor de Computadores website while the official policy is published.",
      rootTitle: "Support and technology solutions",
      keywords: [
        "technical support",
        "computer maintenance",
        "laptop repair",
        "device optimization",
        "networks and connectivity",
        "Doctor de Computadores",
      ],
      serviceNotFound: "Service not found",
      notFoundTitle: "Page not found",
      notFoundDescription: "The page you are looking for does not exist or has moved.",
    },
    home: {
      eyebrow: "Support · Maintenance · Solutions",
      title: "Your technology deserves to perform at its best.",
      description:
        "Technology solutions, maintenance and specialized support so your devices always keep up with what you need.",
      heroNote:
        "We are a service company: we diagnose, maintain and support the technology you use every day.",
      heroImageAlt:
        "Laptop on a work surface with a diagnostic interface layered over it.",
      pillars: [
        {
          label: "Specialized support",
          text: "Help with incidents and everyday questions.",
        },
        {
          label: "Maintenance",
          text: "Reviews that keep your devices in good shape.",
        },
        {
          label: "Technology solutions",
          text: "Optimization, networks and backup.",
        },
      ],
      trust: {
        eyebrow: "Trust",
        title: "Real capabilities, explained plainly.",
        description:
          "We do not publish figures or credentials that have not been confirmed. Here is what we can say with certainty today: the devices we work with and the services we offer.",
        equipmentLabel: "Devices we work with",
        solutionsLabel: "Solution areas",
        servicesLabel: "Available services",
        note: "Verifiable indicators and testimonials will be added once the company confirms them.",
      },
      problem: {
        eyebrow: "The problem",
        title: "Problems with your device?",
        description:
          "A slow computer, a sudden fault or a question about what to upgrade. You do not need to arrive with a diagnosis: describe what is happening and connect it with the service that can help.",
        listLabel: "Common situations",
        serviceLabel: "Related service",
        resolution: "Don't worry, we have the solution.",
        note: "If your situation is not listed here, you can also ask us directly.",
        items: [
          { title: "The computer is running slowly." },
          { title: "A device stopped turning on." },
          { title: "The device keeps failing." },
          { title: "It needs maintenance." },
          { title: "You are not sure which component to upgrade." },
          { title: "You need technical assistance." },
        ],
      },
      benefits: {
        eyebrow: "Benefits",
        title: "What you get when you work with us.",
        description:
          "A technology service is measured by how clearly it diagnoses and how well it explains. This is what you will find in every request.",
        diagramLabel: "Service approach",
        diagramCaption: "Understand · Explain · Resolve",
        items: [
          {
            title: "Diagnosis and technical guidance",
            description:
              "We identify the cause before proposing an intervention and explain the options in plain language.",
          },
          {
            title: "Maintenance and optimization",
            description:
              "Reviews and adjustments that keep devices healthy and responsive in daily use.",
          },
          {
            title: "Solutions for different devices",
            description:
              "Desktops, laptops, systems and networks: each case is approached according to the device and its context.",
          },
          {
            title: "Support throughout the process",
            description:
              "You know where your request stands and what is proposed before any work begins.",
          },
          {
            title: "Focused on real needs",
            description:
              "We prioritize what the device actually needs, without adding anything unnecessary.",
          },
        ],
      },
      how: {
        eyebrow: "Service flow",
        title: "How does it work?",
        description:
          "A simple path so you always know what is happening with your request.",
        note: "The path adapts to each case; these are the main moments.",
        cta: "How to request support",
      },
      faq: {
        eyebrow: "Frequently asked questions",
        title: "Before you write to us.",
        description:
          "Clear, careful answers. When commercial information is missing, we invite you to ask us directly.",
        note: "Is your situation not listed here?",
        items: [
          {
            question: "Which devices can receive maintenance or repair?",
            answer:
              "We work with desktop computers and laptops, and we review software, performance and connectivity. If you have another device, ask us and we will confirm whether we can help.",
          },
          {
            question: "How do I request technical support?",
            answer:
              "You can write to us on WhatsApp or email, or call us. The support page also explains what information is useful to have ready.",
          },
          {
            question: "Can I ask about a problem before bringing my device in?",
            answer:
              "Yes. You can describe what is happening before bringing the device in; that information helps us guide the first review.",
          },
          {
            question: "Do you offer preventive maintenance?",
            answer:
              "Yes, preventive maintenance is one of our services. Ask us for its scope based on your device.",
          },
          {
            question: "Do you also sell computers and accessories?",
            answer:
              "Technology products are offered through our external store. This site focuses on support, maintenance and technology services.",
          },
          {
            question: "How can I find out the cost of a service?",
            answer:
              "It depends on the service and the case. Write to us describing the device and the situation for guidance; commercial details are confirmed directly.",
          },
        ],
      },
      finalCta: {
        eyebrow: "Next step",
        title: "Your technology deserves to be in good hands.",
        description:
          "We are here to help you find the solution you need.",
        channelsLabel: "Direct channels",
      },
    },
    heroVisual: {
      status: "Status",
      statusValue: "Device under review",
      diagnostic: "Diagnosis",
      diagnosticValue: "Identifying the cause",
      support: "Support",
      supportValue: "Specialized assistance",
      caption: "Support · Maintenance · Repair",
    },
    servicesPage: {
      eyebrow: "Services",
      title: "Solutions for every layer of your technology.",
      description:
        "We review devices, systems and connections with the same criterion: understand the context before intervening and explain the options clearly.",
      catalogEyebrow: "Catalog",
      catalogTitle: "Available services",
      catalogDescription:
        "Each link opens a page with the scope of the service, common cases and the type of work involved.",
      organizationEyebrow: "Organization",
      organizationTitle: "Three areas, one approach",
      ctaEyebrow: "Not sure where to start?",
      ctaTitle: "Describe the problem and we will guide you.",
      ctaDescription:
        "You do not need to know the service name. Tell us what is happening and since when, and we will help identify where to start.",
    },
    servicePage: {
      includes: "What is included",
      approach: "Approach",
      typicalCases: "Common cases",
      methodEyebrow: "Method",
      methodTitle: "How we approach this service",
      relatedTitle: "Other services",
      ctaEyebrow: "Request this service",
      ctaTitlePrefix: "Do you need help with",
      ctaDescription:
        "Tell us what is happening and which device is involved. With that information we can guide the next step.",
    },
    about: {
      eyebrow: "About us",
      title: "Understandable technology, better informed decisions.",
      description:
        "Doctor de Computadores focuses on supporting technology use with a simple criterion: understand the problem, explain the alternatives and verify the result.",
      principlesEyebrow: "Principles",
      principlesTitleLead: "A way of working that can be",
      principlesTitleAccent: "explained.",
      principlesDescription:
        "We prefer visible processes to promises that are hard to verify. These principles guide every intervention.",
      approachEyebrow: "Approach",
      approachTitleLead: "Three moments,",
      approachTitleAccent: "one same conversation.",
      approachDescription:
        "Technical work is also communication. These are the moments we want you to recognize in every request.",
      pendingNote:
        "Contact information and the official location are pending confirmation and are published centrally on the contact page.",
      imageAlt:
        "Computer components and tools arranged on a technology workbench.",
      steps: [
        {
          label: "Observe",
          text: "Read the symptoms and review the equipment before acting.",
        },
        {
          label: "Explain",
          text: "Share what we found and the available options.",
        },
        {
          label: "Verify",
          text: "Check the result and leave clear recommendations.",
        },
      ],
      stepPrefix: "Step",
      infoTitle: "Company information",
      infoName: "Name",
      infoLocation: "Location",
      infoSchedule: "Hours",
      infoStore: "Store",
      infoStoreLink: "External link",
      ctaEyebrow: "Let's talk",
      ctaTitle: "Tell us what you need to resolve.",
      ctaDescription:
        "We are ready to guide you toward the most suitable service for your case.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk about your device.",
      description:
        "Choose the channel that feels most comfortable. To guide the first review, it helps to describe the device and what is happening.",
      channelsEyebrow: "Direct channels",
      channelsTitle: "Write to us or call",
      channelsDescription: "These are the available ways to start a conversation.",
      beforeLabel: "Before writing",
      helpTitle: "What information helps",
      helpDescription:
        "You do not need a prior diagnosis. With these details we can understand the context and ask more precise questions.",
      preparation: [
        "Type of device and system in use",
        "How long the problem has been present",
        "Whether there were recent changes",
        "What you expect to work again",
      ],
      storeTitle: "External store",
      storeDescription:
        "To browse technology products, visit the official store on its external domain.",
      attentionLabel: "Service note",
    },
    support: {
      eyebrow: "Support",
      title: "First, let's understand the problem.",
      description:
        "This page brings together what you need to start a request: where to write, what information to prepare and how support is organized.",
      faqEyebrow: "Frequently asked questions",
      faqTitle: "Before writing to us",
      faqDescription:
        "If your situation is not listed here, you can describe it directly through any of the contact channels.",
      flowEyebrow: "Support",
      flowTitle: "How a request is organized",
      ctaEyebrow: "Technical support",
      ctaTitle: "We are ready to help.",
      ctaDescription:
        "Tell us what is happening with your device and we will guide you through the next steps.",
    },
    privacy: {
      eyebrow: "Legal",
      title: "Privacy",
      description:
        "This section presents the available information while the official legal document for Doctor de Computadores is published.",
      statusTitle: "Status of this document",
      paragraphs: [
        "The final privacy policy is pending review and publication. This site does not include data capture forms, payment processing or its own analytics systems.",
        "Contact links open your email app or WhatsApp. Any information you choose to share through those channels is subject to the terms of the platforms you use.",
      ],
      contactPrefix: "For questions about this site, you can write to",
    },
    cta: {
      eyebrow: "Contact",
      title: "Tell us what is happening.",
      description:
        "Write through your preferred channel and describe the device and the problem. With that information we can guide the first review.",
      contactButton: "Request support",
      storeButton: "External store",
      channelsLabel: "Support channels",
    },
    notFound: {
      eyebrow: "Error 404",
      title: "This page does not exist.",
      description:
        "The address may have changed or the link may be incorrect. You can return home or browse the service catalog.",
      routesTitle: "Available pages",
    },
    error: {
      eyebrow: "Unexpected error",
      title: "We could not load this section.",
      description:
        "Please try again. If the problem continues, you can return home or contact us through one of the contact channels.",
    },
    loading: {
      ariaLabel: "Loading content",
      hidden: "Loading content…",
    },
    differentials: [
      {
        title: "Diagnosis before acting",
        description:
          "We first identify the cause of the symptom. This way the intervention responds to a real need rather than an assumption.",
      },
      {
        title: "Clear explanations",
        description:
          "Each step is communicated in plain language so you can make decisions with enough information.",
      },
      {
        title: "Proportional solutions",
        description:
          "We propose the right alternative for the device and how you use it, without adding unnecessary elements.",
      },
      {
        title: "Final verification",
        description:
          "We close each job by checking that the device works and leaving recommendations for the future.",
      },
    ],
    processSteps: [
      {
        title: "Tell us what you need",
        description:
          "Describe your problem or need in your own words. You do not need to know the name of the service.",
      },
      {
        title: "We assess your device",
        description:
          "We review the situation to identify what is happening and which alternatives are possible.",
      },
      {
        title: "We present a solution",
        description:
          "We explain the work to be done and the options before carrying out any intervention.",
      },
      {
        title: "We resolve your need",
        description:
          "We carry out the agreed service and check the result.",
      },
    ],
    technologyCategories: [
      {
        label: "Devices",
        title: "Computers and laptops",
        description:
          "Review, maintenance and repair of the systems that support your daily work.",
      },
      {
        label: "System",
        title: "Software and performance",
        description: "Organization, updates and adjustments so tools respond better.",
      },
      {
        label: "Connection",
        title: "Networks and devices",
        description:
          "Connectivity, access points and network equipment organized for your space.",
      },
      {
        label: "Protection",
        title: "Information and backup",
        description:
          "Access, backups and good practices to protect what you store.",
      },
    ],
    supportTopics: [
      {
        question: "How do I request support?",
        answer:
          "Write to us on WhatsApp or email, or call the number listed on the contact page. Tell us what device you have and what is happening.",
      },
      {
        question: "What information is useful to have ready?",
        answer:
          "The type of device, the system it uses, how long the problem has been present and whether there were recent changes. That helps us guide the first review.",
      },
      {
        question: "Is support remote or on-site?",
        answer:
          "The format depends on the case and on the availability confirmed with the team. We agree on it with you before intervening.",
      },
      {
        question: "Where can I buy technology products?",
        answer:
          "Products are offered through the external Doctor de Computadores store. The site includes a link to that store.",
      },
      {
        question: "What are your business hours?",
        answer:
          "The official hours are pending confirmation. Once available, they will be published on the contact page.",
      },
    ],
    serviceCategories: [
      {
        title: "Support and diagnosis",
        description:
          "Services to understand the problem, improve performance and support daily technology use.",
      },
      {
        title: "Device care",
        description:
          "Reviews and repairs focused on keeping computers and laptops in good condition.",
      },
      {
        title: "Technology infrastructure",
        description:
          "Networks, connectivity and information protection for more organized work environments.",
      },
    ],
    services: [
      {
        title: "Technical support",
        category: "Support and diagnosis",
        shortDescription:
          "Help with incidents, usage questions and recurring problems with your devices.",
        description:
          "Technical support focuses on understanding what is happening, identifying the cause and guiding you through the solution. Whether it is a one-off failure or a recurring difficulty, the goal is to leave the device in a clear and stable working condition.",
        highlights: [
          "Guided diagnosis of the problem",
          "Explanation in understandable language",
          "Recommendations based on the case",
        ],
        includes: [
          "Review of the general condition of the device",
          "Identification of errors and symptoms",
          "Guidance on correct use",
          "Preventive suggestions",
        ],
        typicalCases: [
          "The computer does not turn on or shuts down unexpectedly",
          "Applications that close or respond slowly",
          "Questions about setup and daily use",
        ],
      },
      {
        title: "Preventive maintenance",
        category: "Device care",
        shortDescription:
          "Periodic checks to detect wear, dust buildup and risks before they become failures.",
        description:
          "Preventive maintenance reveals the real condition of the device and supports informed decisions. The review focuses on components, ventilation, storage and the general system configuration.",
        highlights: [
          "Physical and component inspection",
          "Proper internal cleaning",
          "System verification",
        ],
        includes: [
          "Inspection of case, ports and ventilation",
          "Internal cleaning and dust removal",
          "Temperature and performance review",
          "Report of findings and recommendations",
        ],
        typicalCases: [
          "Devices that overheat or make noise",
          "Lower than expected performance",
          "Preparation before a period of intensive use",
        ],
      },
      {
        title: "Computer and laptop repair",
        category: "Device care",
        shortDescription:
          "Assessment and repair of faults in desktop computers and laptops, focused on the cause of the problem.",
        description:
          "When a device fails, the important thing is to determine which component or configuration is behind the symptom. The process combines testing, physical inspection and final verification so the repair is meaningful and not just a temporary fix.",
        highlights: [
          "Tests before intervening",
          "Root cause diagnosis",
          "Verification after repair",
        ],
        includes: [
          "Power-on and component tests",
          "Review of connections and ports",
          "Correction or replacement based on diagnosis",
          "Final functionality check",
        ],
        typicalCases: [
          "Faulty screen, keyboard or battery",
          "System startup problems",
          "Connectors and ports that do not respond",
        ],
      },
      {
        title: "Optimization and performance",
        category: "Support and diagnosis",
        shortDescription:
          "Adjustments so the device responds better in everyday tasks, without changing what already works.",
        description:
          "Optimization aims to remove bottlenecks, organize unnecessary processes and adjust system settings. The work is deliberate: only elements with a real impact on daily use are modified.",
        highlights: [
          "Measurements before and after",
          "Cleanup of unnecessary processes",
          "Adjustments focused on your use",
        ],
        includes: [
          "Review of startup and background programs",
          "Freeing up space and organization",
          "System configuration adjustments",
          "Performance check",
        ],
        typicalCases: [
          "Slow system startup",
          "Low available storage capacity",
          "Applications that consume too many resources",
        ],
      },
      {
        title: "Networks and connectivity",
        category: "Technology infrastructure",
        shortDescription:
          "Design, review and adjustment of networks so the connection is stable and understandable in every workspace.",
        description:
          "A reliable network depends on good layout, coherent configuration and periodic review. This service covers basic connectivity through organizing access points and network equipment.",
        highlights: [
          "Clear network map",
          "Organized configuration",
          "Connectivity tests",
        ],
        includes: [
          "Mapping of network points and devices",
          "Review of router, switch and access points",
          "Adjustment of names, passwords and segmentation",
          "Connection and coverage tests",
        ],
        typicalCases: [
          "Intermittent internet drops",
          "Areas with weak wireless signal",
          "Difficulty sharing resources on the network",
        ],
      },
      {
        title: "Digital security and backup",
        category: "Technology infrastructure",
        shortDescription:
          "Practical measures to protect information and keep backups that can actually be restored.",
        description:
          "Digital security does not have to be complicated. It means organizing access, keeping the system updated and having verified backups. The goal is to reduce risks and know what to do if something goes wrong.",
        highlights: [
          "Review of access and permissions",
          "Verified backups",
          "Safe-use recommendations",
        ],
        includes: [
          "Review of users and passwords",
          "Verification of system updates",
          "Backup configuration",
          "File recovery test",
        ],
        typicalCases: [
          "Suspicious messages or impersonation attempts",
          "Recent file loss",
          "Devices shared by several people",
        ],
      },
    ],
  },
} as const;

export type Dictionary = (typeof translations)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return translations[locale];
}

export type LocalizedService = Service;

export function getLocalizedServices(locale: Locale): readonly LocalizedService[] {
  const copy = getDictionary(locale).services;

  return services.map((service, index) => ({
    ...service,
    ...copy[index],
  }));
}

export function getLocalizedServiceBySlug(locale: Locale, slug: string) {
  return getLocalizedServices(locale).find((service) => service.slug === slug);
}

export function getLocalizedServiceCategories(locale: Locale) {
  const copy = getDictionary(locale).serviceCategories;

  return serviceCategories.map((category, index) => ({
    number: category.number,
    slugs: category.slugs,
    ...copy[index],
  }));
}

export function getLocalizedDifferentials(locale: Locale): readonly Differential[] {
  return getDictionary(locale).differentials.map((item, index) => ({
    number: String(index + 1).padStart(2, "0"),
    icon: differentialsIcons[index],
    ...item,
  }));
}

export function getLocalizedProcessSteps(locale: Locale): readonly ProcessStep[] {
  return getDictionary(locale).processSteps.map((item, index) => ({
    number: String(index + 1).padStart(2, "0"),
    ...item,
  }));
}

export function getLocalizedTechnologyCategories(
  locale: Locale,
): readonly TechnologyCategory[] {
  const copy = getDictionary(locale).technologyCategories;

  return technologyCategoryIcons.map((icon, index) => ({
    icon,
    ...copy[index],
  }));
}

export function getLocalizedSupportTopics(locale: Locale): readonly SupportTopic[] {
  return getDictionary(locale).supportTopics.map((topic) => ({ ...topic }));
}

export type LocalizedProblem = Problem & { title: string };

export function getLocalizedProblems(locale: Locale): readonly LocalizedProblem[] {
  const copy = getDictionary(locale).home.problem.items;

  return problems.map((problem, index) => ({
    ...problem,
    title: copy[index].title,
  }));
}

export type LocalizedBenefit = Benefit & { title: string; description: string };

export function getLocalizedBenefits(locale: Locale): readonly LocalizedBenefit[] {
  const copy = getDictionary(locale).home.benefits.items;

  return benefits.map((benefit, index) => ({
    ...benefit,
    ...copy[index],
  }));
}

export type LocalizedFaq = { id: string; question: string; answer: string };

export function getLocalizedFaq(locale: Locale): readonly LocalizedFaq[] {
  return getDictionary(locale).home.faq.items.map((item, index) => ({
    id: `faq-${index + 1}`,
    ...item,
  }));
}

const differentialsIcons = [
  "search",
  "eye",
  "lightbulb",
  "clipboard",
] as const satisfies readonly Differential["icon"][];

const technologyCategoryIcons = [
  "laptop",
  "cpu",
  "network",
  "shield",
] as const satisfies readonly TechnologyCategory["icon"][];
