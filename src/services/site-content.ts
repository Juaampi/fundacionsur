import type { ClassContent, HeroMetric, NewsItem, Program } from "@/types";

export const heroMetrics: HeroMetric[] = [
  { value: "15", label: "años ininterrumpidos capacitando y formando RRHH" },
  { value: "240", label: "empresas capacitadas" },
  { value: "2500", label: "alumnos certificados" },
  { value: "AR · PY · UY", label: "presencia en Argentina, Paraguay y Uruguay" },
];

export const programs: Program[] = [
  {
    title: "Motoniveladora",
    description:
      "Capacitación teórico-práctica enfocada en lectura de terreno, maniobra segura, mantenimiento preventivo y desempeño eficiente en obra.",
    bullets: [
      "Buenas prácticas operativas y seguridad aplicada",
      "Criterio técnico para uso correcto del equipo",
      "Evaluación de competencias y certificación laboral",
    ],
  },
  {
    title: "Grúa",
    description:
      "Programa intensivo para maniobra controlada de cargas, prevención de incidentes y comprensión integral de la operación segura.",
    bullets: [
      "Seguridad operativa y prevención de fallas",
      "Práctica aplicada con foco en responsabilidad técnica",
      "Entrenamiento para contextos productivos exigentes",
    ],
  },
  {
    title: "Capacitación itinerante e in company",
    description:
      "Formación adaptada para organizaciones, obras y equipos que necesitan contenidos situados, rápidos de aplicar y alineados al entorno laboral.",
    bullets: [
      "Modalidad flexible para empresas y comunidades",
      "Seminarios, inspección y clases teóricas y prácticas",
      "Acompañamiento documental y fortalecimiento de perfiles",
    ],
  },
];

export const newsItems: NewsItem[] = [
  {
    date: "2026-04-12",
    title: "Más material disponible para alumnos y participantes",
    description:
      "La sección de descargas permite publicar guías, apuntes, presentaciones y archivos de apoyo administrados desde el panel privado.",
  },
  {
    date: "2026-03-08",
    title: "Capacitaciones con foco en seguridad, técnica y factor humano",
    description:
      "La propuesta institucional consolida su enfoque práctico y didáctico, priorizando desempeño seguro y comprensión del trabajo real.",
  },
  {
    date: "2026-02-17",
    title: "Programas para empresas, obras y capacitaciones itinerantes",
    description:
      "Se amplían los formatos de formación para responder a necesidades concretas de campo, productividad y empleabilidad.",
  },
];

export const institutionalCopy = {
  eyebrow: "15 Años ininterrumpidos capacitando y formando RRHH en Argentina, Paraguay y Uruguay",
  title: "Experiencia, conocimientos y saber hacer.",
  subtitle:
    "Fundación Sur Servicios Educativos acompaña a personas, empresas y equipos técnicos con programas de formación profesional en maquinaria pesada, seguridad operativa y desempeño laboral en campo real.",
  heroSummary:
    "La web pública mantiene el nuevo diseño contemporáneo y suma el acceso al panel administrador y a la sección de materiales sin romper la identidad visual.",
  aboutTitle: "Quiénes somos",
  aboutParagraphs: [
    "Somos una fundación educativa creada y dirigida por el profesor Miguel Ángel Vargas, docente de formación profesional con extensa experiencia en operación y producción de maquinarias pesadas, además de trayectoria en el campo productivo vial, minero y petrolero.",
    "Como punto de partida, Fundación Sur programa y ejecuta capacitaciones en distintos perfiles laborales basados en la experiencia, la educación y el trabajo real.",
    "Nuestro mayor logro es marcar un antes y un después en la calidad de los recursos humanos vinculados a maquinaria pesada, certificando aptitudes laborales y brindando herramientas adecuadas para el correcto uso de los equipos.",
    "Esto colabora con la reducción de roturas, mejora operativa y priorización del capital humano desde la seguridad y la responsabilidad técnica.",
  ],
  differentiationTitle: "Qué hacemos",
  differentiationBullets: [
    "Formación y capacitación de RRHH para obras viales, mineras, petroleras, civiles y portuarias",
    "Programas itinerantes o en escuela propia, con profesores especializados para cada oficio",
    "Inspección, seminarios y clases teóricas y prácticas para empresas, mandos medios e ingenieros",
    "Capacitación con valor agregado orientada a seguridad, productividad y empleabilidad",
  ],
  credentialsTitle: "Respaldo institucional",
  credentialsText:
    "Unidad Capacitadora Nacional Nro 27.508. Matrícula Nacional N° 016 “A”/17. Registro institucional y documentación de respaldo para formación y certificación.",
  directorTitle: "Dirección de capacitación",
  directorName: "Miguel Ángel Vargas",
  directorText:
    "Director de capacitación y profesor de formación profesional, con experiencia concreta en operación de maquinaria pesada, formación técnica y desarrollo de perfiles laborales competitivos.",
};

export const galleryImages = [
  "/images/gallery/field-practice-1.jpeg",
  "/images/gallery/field-practice-2.jpeg",
  "/images/gallery/field-practice-3.jpeg",
  "/images/gallery/gallery-whatsapp-02.jpeg",
  "/images/gallery/gallery-whatsapp-03.jpeg",
  "/images/gallery/gallery-whatsapp-04.jpeg",
  "/images/gallery/gallery-whatsapp-05.jpeg",
  "/images/gallery/gallery-whatsapp-06.jpeg",
  "/images/gallery/gallery-whatsapp-07.jpeg",
];

export const galleryMedia = [
  ...galleryImages.map((src) => ({
    type: "image" as const,
    src,
    alt: "Prácticas y formación Fundación Sur",
  })),
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.44.52 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.44.52 PM (2).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.44.52 PM (1).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.44.51 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.44.50 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.11 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.10 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.10 PM (3).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.10 PM (2).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.10 PM (1).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.09 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.09 PM (3).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.09 PM (2).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.09 PM (1).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.08 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.08 PM (1).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.06 PM.jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "image" as const,
    src: encodeURI("/gallery/WhatsApp Image 2026-05-13 at 7.42.06 PM (1).jpeg"),
    alt: "Actividad de capacitación Fundación Sur",
  },
  {
    type: "video" as const,
    src: encodeURI("/gallery/WhatsApp Video 2026-05-13 at 7.40.24 PM.mp4"),
    alt: "Video de capacitación Fundación Sur",
  },
  {
    type: "video" as const,
    src: encodeURI("/gallery/WhatsApp Video 2026-05-13 at 7.40.32 PM.mp4"),
    alt: "Video de capacitación Fundación Sur",
  },
  {
    type: "video" as const,
    src: encodeURI("/gallery/WhatsApp Video 2026-05-13 at 7.42.04 PM.mp4"),
    alt: "Video de capacitación Fundación Sur",
  },
  {
    type: "video" as const,
    src: encodeURI("/gallery/WhatsApp Video 2026-05-13 at 7.42.05 PM.mp4"),
    alt: "Video de capacitación Fundación Sur",
  },
];

export const institutionalPillars = [
  {
    title: "Aspecto técnico",
    description:
      "Fundamenta el objetivo de la formación y ordena la toma de decisiones en campo.",
  },
  {
    title: "Aspecto práctico y didáctico",
    description:
      "Es lo que nos caracteriza, convirtiendo la capacitación en un programa eficiente y aplicable.",
  },
  {
    title: "Factor humano",
    description:
      "Potenciamos el capital humano desde la comunicación, la seguridad y la comprensión del trabajo real.",
  },
  {
    title: "Certificación con valor agregado",
    description:
      "Nuestras certificaciones buscan reflejar aptitud laboral, criterio técnico y mejora continua.",
  },
];

export const featuredVideos = [
  {
    title: "Presentación institucional",
    description:
      "Una mirada general sobre la experiencia, propuesta educativa y alcance formativo de Fundación Sur.",
    embedUrl: "https://www.youtube.com/embed/l88wlqRDP4I",
  },
  {
    title: "Prácticas y despliegue técnico",
    description:
      "Visualizá cómo se trabaja la capacitación práctica, la corrección de maniobras y la formación orientada al desempeño laboral.",
    embedUrl: "https://www.youtube.com/embed/B3co8NRrxJQ?start=111",
  },
];

export const contactInfo = {
  phones: ["3512070609", "3516371740", "3516180655"],
  emails: ["csurfundacion@yahoo.com", "miguelangel_vargas@yahoo.com.ar"],
  address:
    "Manzana 13 Casa 23, Barrio Arturo Capdevila, Córdoba Capital, CP 5012, Argentina",
  facebook: "https://www.facebook.com/csurfundacion/",
  youtube: "https://www.youtube.com/watch?v=l88wlqRDP4I",
  whatsapp: "5493512070609",
};

export const categories = [
  "Excavadora",
  "Retro Excavadora",
  "Motoniveladora",
  "Manejo defensivo de camión",
  "Pala cargadora",
  "Grúas",
  "Auto elevador",
  "Mecánica vial",
  "Mecánica hidráulica",
  "Mandos medios",
  "Camiones mineros",
];

export const sampleMaterials: ClassContent[] = [
  {
    id: "sample-1",
    title: "Excavadora",
    description: "Tapa del cuaderno de clases de Excavadora.",
    category: "Excavadora",
    date: "2026-04-01",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112815.png"),
    status: "published",
  },
  {
    id: "sample-2",
    title: "Retro Excavadora",
    description: "Tapa del cuaderno de clases de Retro Excavadora.",
    category: "Retro Excavadora",
    date: "2026-03-20",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112820.png"),
    status: "published",
  },
  {
    id: "sample-3",
    title: "Motoniveladora",
    description: "Tapa del cuaderno de clases de Motoniveladora.",
    category: "Motoniveladora",
    date: "2026-03-12",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112830.png"),
    status: "published",
  },
  {
    id: "sample-4",
    title: "Manejo defensivo de camión",
    description: "Tapa del cuaderno de clases de Manejo defensivo de camión.",
    category: "Manejo defensivo de camión",
    date: "2026-02-28",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112835.png"),
    status: "published",
  },
  {
    id: "sample-5",
    title: "Pala cargadora",
    description: "Tapa del cuaderno de clases de Pala cargadora.",
    category: "Pala cargadora",
    date: "2026-02-10",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112841.png"),
    status: "published",
  },
  {
    id: "sample-6",
    title: "Grúas",
    description: "Tapa del cuaderno de clases de Grúas.",
    category: "Grúas",
    date: "2026-02-05",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112846.png"),
    status: "published",
  },
  {
    id: "sample-7",
    title: "Auto elevador",
    description: "Tapa del cuaderno de clases de Auto elevador.",
    category: "Auto elevador",
    date: "2026-02-01",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112851.png"),
    status: "published",
  },
  {
    id: "sample-8",
    title: "Mecánica vial",
    description: "Tapa del cuaderno de clases de Mecánica vial.",
    category: "Mecánica vial",
    date: "2026-01-28",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112857.png"),
    status: "published",
  },
  {
    id: "sample-9",
    title: "Mecánica hidráulica",
    description: "Tapa del cuaderno de clases de Mecánica hidráulica.",
    category: "Mecánica hidráulica",
    date: "2026-01-22",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112906.png"),
    status: "published",
  },
  {
    id: "sample-10",
    title: "Mandos medios",
    description: "Tapa del cuaderno de clases de Mandos medios.",
    category: "Mandos medios",
    date: "2026-01-18",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112910.png"),
    status: "published",
  },
  {
    id: "sample-11",
    title: "Camiones mineros",
    description: "Tapa del cuaderno de clases de Camiones mineros.",
    category: "Camiones mineros",
    date: "2026-01-12",
    file_url: "#",
    image_url: encodeURI("/manual-covers/Captura de pantalla 2026-05-14 112917.png"),
    status: "published",
  },
];
