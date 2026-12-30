// Textos del sitio en ES/EN.
// Fuente: CV de Admin Zaid Ibáñez Martínez (dic. 2026) + sitio del laboratorio.

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export function hasLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

const es = {
  meta: {
    title: "Admin Zaid Ibáñez Martínez · Ciencia de datos y software científico",
    description:
      "Físico en formación por la UNAM. Desarrollo software, entreno modelos de aprendizaje profundo y aplico ciencia de datos a problemas científicos.",
  },
  nav: {
    about: "Sobre mí",
    timeline: "Trayectoria",
    projects: "Proyectos",
    skills: "Herramientas",
    contact: "Contacto",
    theme: "Cambiar tema claro/oscuro",
    brand: "Marca",
    home: "Admin Zaid, inicio",
    lang: "Ver en inglés",
  },
  hero: {
    eyebrow: "Ciencia de datos · Desarrollo de software",
    name: "Admin Zaid Ibáñez Martínez",
    role: "Físico en formación · Desarrollador de software",
    tagline: "Entreno modelos. Construyo software.",
    lead: "Físico en formación por la UNAM. Realizo mi servicio social como desarrollador en el laboratorio de inteligencia artificial en paleontología del Instituto de Geología. Me interesan el aprendizaje profundo, el software y la visualización 3D.",
    ctaProjects: "Ver proyectos",
    ctaContact: "Contacto",
    location: "Ciudad de México",
    status: "UNAM · Instituto de Geología",
    portraitAlt: "Retrato de Admin Zaid Ibáñez Martínez con iluminación cinematográfica",
    portraitAltSecondary: "Admin Zaid Ibáñez Martínez recibiendo el reconocimiento de primer lugar en la 4.ª Reunión de Estudiantes del IGL.",
    portraitLabel: "Galería",
  },
  about: {
    title: "Sobre mí",
    lead: "Datos, modelos y software.",
    paragraphs: [
      "Estudio la Licenciatura en Física en la Facultad de Ciencias de la UNAM y estoy próximo a titularme. Actualmente realizo mi servicio social como desarrollador en el laboratorio de inteligencia artificial en paleontología del Instituto de Geología, donde construyo software científico para el estudio de fósiles en tres dimensiones.",
      "Antes trabajé como desarrollador de software en el Sistema de Transporte Colectivo Metro de la Ciudad de México, donde construí una aplicación web de facturación integrada al sistema operativo del metro. Me interesa aplicar ciencia de datos y aprendizaje automático a problemas científicos concretos, y que las herramientas sean accesibles para cualquier investigador.",
    ],
    facts: [
      { label: "Formación", value: "Licenciatura en Física, Facultad de Ciencias, UNAM · en curso" },
      { label: "Adscripción", value: "Instituto de Geología, UNAM" },
      { label: "Ubicación", value: "Ciudad de México" },
      { label: "Correo", value: "zaidibanez@ciencias.unam.mx" },
      { label: "Idiomas", value: "Español nativo · Inglés B2 · Francés A2" },
    ],
  },
  timeline: {
    title: "Trayectoria",
    lead: "Investigación, desarrollo, formación y reconocimientos.",
    items: [
      {
        period: "sep. 2026",
        role: "1.er lugar · ponencia",
        org: "4.ª Reunión de Estudiantes del IGL",
        place: "Instituto de Geología, UNAM",
        bullets: [
          "Reconocimiento por la ponencia «Paleo-Mesh: un visualizador web de mallas 3D para fósiles con biblioteca digital integrada», en el área de Paleontología.",
        ],
        link: {
          label: "Ver reconocimiento (PDF)",
          href: "/reconocimiento/igl-2026-primer-lugar.pdf",
        },
      },
      {
        period: "2026 — presente",
        role: "Desarrollador · servicio social",
        org: "Laboratorio de Inteligencia Artificial en Paleontología",
        place: "Instituto de Geología, UNAM",
        bullets: [
          "Desarrollo del sitio institucional bilingüe y de herramientas de software científico.",
          "Pruebas de QA del backend PaleoVox para el aumento de datos tafonómico.",
        ],
      },
      {
        period: "2026 — presente",
        role: "Primer autor",
        org: "Paleo-Mesh",
        place: "Proyecto de investigación",
        bullets: ["Visualizador web de mallas 3D para fósiles con biblioteca digital integrada."],
      },
      {
        period: "dic. 2022 — mar. 2023",
        role: "Desarrollador de software",
        org: "Sistema de Transporte Colectivo Metro",
        place: "Ciudad de México",
        bullets: [
          "Aplicación web de facturación de alto tráfico en HTML, CSS, JavaScript, JSP y SQL, integrada al sistema operativo del Metro.",
          "Optimización de flujos de usuario y tiempos de respuesta en procesos críticos.",
          "Mitigación de vulnerabilidades en autenticación y acceso a la base de datos.",
        ],
      },
      {
        period: "En curso",
        role: "Licenciatura en Física",
        org: "Facultad de Ciencias",
        place: "UNAM",
        bullets: ["Formación en modelado matemático, física teórica, análisis de datos y simulación computacional."],
      },
      {
        period: "abr. 2024",
        role: "Certificación",
        org: "Applied Data Science with Python",
        place: "University of Michigan",
        bullets: ["Programa especializado en ciencia de datos aplicada con Python."],
      },
    ],
  },
  projects: {
    title: "Proyectos",
    lead: "Herramientas para digitalizar, visualizar y analizar el registro fósil.",
    viewLabel: "Ver repositorio",
    items: [
      {
        title: "Paleo-Mesh",
        role: "Primer autor · full-stack",
        period: "2026",
        description:
          "Visualizador web de mallas 3D para fósiles con biblioteca digital integrada: carga, rotación, cortes y metadatos paleontológicos sin instalar software. Obtuvo el 1.er lugar en la presentación de ponencias del área de Paleontología de la 4.ª Reunión de Estudiantes del IGL (2026).",
        stack: ["Next.js", "React", "Three.js", "Supabase", "AWS S3"],
        link: { label: "Ver sitio", href: "https://mesh.amarox.dev" },
      },
      {
        title: "Predicción de enfermedad cardíaca",
        role: "Ciencia de datos · proyecto de curso individual",
        period: "2025",
        description:
          "Clasificación para diagnóstico cardíaco con el dataset clínico de la UCI (303 pacientes, 13 variables). Comparación de regresión logística, árbol de decisión, random forest y XGBoost con GridSearchCV.",
        stack: ["Python", "pandas", "scikit-learn", "XGBoost", "matplotlib"],
        link: { label: "Ver repositorio", href: "https://github.com/azimstudio/Proyecto-Predicci-n-de-Enfermedad-Card-aca" },
      },
      {
        title: "Facturación del Metro",
        role: "Desarrollador de software",
        period: "2022 — 2023",
        description:
          "Aplicación web de facturación de alto tráfico en HTML, CSS, JavaScript, JSP y SQL, integrada al sistema operativo del Metro de la Ciudad de México.",
        stack: ["JavaScript", "JSP", "SQL", "Bootstrap"],
      },
      {
        title: "PaleoVox",
        role: "Pruebas de QA",
        period: "2026",
        description:
          "Backend de aumento de datos tafonómico: convierte mallas en vóxeles, aplica daño (compactación, erosión, rotación, fractura) y reconstruye la geometría. Participé en las pruebas de calidad (QA) del proyecto.",
        stack: ["Python", "Open3D", "NumPy", "scikit-image"],
      },
      {
        title: "Paleo-CNN",
        role: "Desarrollo principal",
        period: "2026 — presente",
        description:
          "Clasificación de restos fósiles a partir de mallas 3D, con aumento de datos tafonómico para compensar la escasez de especímenes. Incluye un catálogo web del dataset de uso interno y la propuesta técnica del proyecto; en desarrollo. Bajo la supervisión académica del Dr. Jesús Alberto Díaz Cruz.",
        stack: ["Python", "Aprendizaje profundo", "Open3D", "Next.js"],
      },
      {
        title: "Sitio del laboratorio",
        role: "Desarrollo web",
        period: "2026",
        description:
          "Sitio bilingüe español/inglés con identidad visual propia, fichas de proyectos y perfiles de colaboradores.",
        stack: ["Next.js 16", "React 19", "TypeScript", "Vercel"],
        link: { label: "Ver sitio", href: "https://uiap.amarox.dev" },
      },
    ],
  },
  skills: {
    title: "Herramientas",
    lead: "Lo que uso para construir y analizar.",
    groups: [
      { title: "Lenguajes", items: ["Python", "SQL", "JavaScript", "HTML/CSS"] },
      { title: "Datos y ML", items: ["pandas", "NumPy", "scikit-learn", "XGBoost", "matplotlib"] },
      { title: "Web y backend", items: ["Next.js", "React", "JSP", "REST APIs"] },
      { title: "Bases de datos", items: ["MySQL", "SQLite"] },
      { title: "Herramientas", items: ["Git", "Jupyter", "LaTeX", "VS Code"] },
    ],
  },
  contact: {
    title: "Contacto",
    lead: "¿Colaboramos? Escríbeme.",
    email: "zaidibanez@ciencias.unam.mx",
    location: "Ciudad de México",
    links: [
      { label: "GitHub", href: "https://github.com/azimstudio" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/zaid-iba%C3%B1ez-00a29b20b/" },
    ],
    cv: { label: "Descargar CV", href: "/cv/admin-zaid-ibanez-cv.pdf" },
  },
  footer: "Admin Zaid Ibáñez Martínez",
};

const en: typeof es = {
  meta: {
    title: "Admin Zaid Ibáñez Martínez · Data science & scientific software",
    description:
      "Physics student at UNAM. I build software, train deep learning models and apply data science to scientific problems.",
  },
  nav: {
    about: "About",
    timeline: "Timeline",
    projects: "Projects",
    skills: "Tools",
    contact: "Contact",
    theme: "Toggle light/dark theme",
    brand: "Brand",
    home: "Admin Zaid, home",
    lang: "View in Spanish",
  },
  hero: {
    eyebrow: "Data science · Software development",
    name: "Admin Zaid Ibáñez Martínez",
    role: "Physics student · Software developer",
    tagline: "I train models. I build software.",
    lead: "Physics student at UNAM. I am completing my social service as a developer at the artificial intelligence in paleontology laboratory of the Institute of Geology. I am interested in deep learning, software and 3D visualization.",
    ctaProjects: "View projects",
    ctaContact: "Contact",
    location: "Mexico City",
    status: "UNAM · Institute of Geology",
    portraitAlt: "Portrait of Admin Zaid Ibáñez Martínez with cinematic lighting",
    portraitAltSecondary: "Admin Zaid Ibáñez Martínez receiving the first-place award at the 4th IGL Student Meeting.",
    portraitLabel: "Gallery",
  },
  about: {
    title: "About",
    lead: "Data, models and software.",
    paragraphs: [
      "I am studying Physics at the School of Sciences of UNAM and I am close to graduating. I am currently completing my social service as a developer at the artificial intelligence in paleontology laboratory of the Institute of Geology, where I build scientific software for the study of fossils in three dimensions.",
      "Previously I worked as a software developer at the Mexico City Metro (Sistema de Transporte Colectivo), where I built a high-traffic billing web application integrated with the metro's operating system. I am interested in applying data science and machine learning to concrete scientific problems, and in making tools accessible to any researcher.",
    ],
    facts: [
      { label: "Education", value: "B.Sc. in Physics, School of Sciences, UNAM · in progress" },
      { label: "Affiliation", value: "Institute of Geology, UNAM" },
      { label: "Location", value: "Mexico City" },
      { label: "Email", value: "zaidibanez@ciencias.unam.mx" },
      { label: "Languages", value: "Spanish native · English B2 · French A2" },
    ],
  },
  timeline: {
    title: "Timeline",
    lead: "Research, development, training and awards.",
    items: [
      {
        period: "Sep 2026",
        role: "1st place · presentation",
        org: "4th IGL Student Meeting",
        place: "Institute of Geology, UNAM",
        bullets: [
          "Award for the presentation “Paleo-Mesh: a web viewer for 3D fossil meshes with an integrated digital library”, in the Paleontology area.",
        ],
        link: {
          label: "View recognition (PDF)",
          href: "/reconocimiento/igl-2026-primer-lugar.pdf",
        },
      },
      {
        period: "2026 — present",
        role: "Developer · social service",
        org: "Artificial Intelligence in Paleontology Laboratory",
        place: "Institute of Geology, UNAM",
        bullets: [
          "Development of the bilingual institutional site and scientific software tools.",
          "QA testing of the PaleoVox backend for taphonomic data augmentation.",
        ],
      },
      {
        period: "2026 — present",
        role: "First author",
        org: "Paleo-Mesh",
        place: "Research project",
        bullets: ["Web viewer of 3D fossil meshes with an integrated digital library."],
      },
      {
        period: "Dec 2022 — Mar 2023",
        role: "Software developer",
        org: "Mexico City Metro",
        place: "Mexico City",
        bullets: [
          "High-traffic billing web application in HTML, CSS, JavaScript, JSP and SQL, integrated with the Metro's operating system.",
          "User-flow and response-time optimization in critical processes.",
          "Mitigation of vulnerabilities in authentication and database access.",
        ],
      },
      {
        period: "In progress",
        role: "B.Sc. in Physics",
        org: "School of Sciences",
        place: "UNAM",
        bullets: ["Training in mathematical modeling, theoretical physics, data analysis and computational simulation."],
      },
      {
        period: "Apr 2024",
        role: "Certificate",
        org: "Applied Data Science with Python",
        place: "University of Michigan",
        bullets: ["Specialization in applied data science with Python."],
      },
    ],
  },
  projects: {
    title: "Projects",
    lead: "Tools to digitize, visualize and analyze the fossil record.",
    viewLabel: "View repository",
    items: [
      {
        title: "Paleo-Mesh",
        role: "First author · full-stack",
        period: "2026",
        description:
          "Web viewer for 3D fossil meshes with an integrated digital library: load, rotate, slice and read paleontological metadata without installing software. Won first place in the Paleontology area presentation session at the 4th IGL Student Meeting (2026).",
        stack: ["Next.js", "React", "Three.js", "Supabase", "AWS S3"],
        link: { label: "View site", href: "https://mesh.amarox.dev" },
      },
      {
        title: "Heart disease prediction",
        role: "Data science · individual course project",
        period: "2025",
        description:
          "Classification for heart disease diagnosis using the UCI clinical dataset (303 patients, 13 variables). Compared logistic regression, decision tree, random forest and XGBoost with GridSearchCV.",
        stack: ["Python", "pandas", "scikit-learn", "XGBoost", "matplotlib"],
        link: { label: "View repository", href: "https://github.com/azimstudio/Proyecto-Predicci-n-de-Enfermedad-Card-aca" },
      },
      {
        title: "Metro billing system",
        role: "Software developer",
        period: "2022 — 2023",
        description:
          "High-traffic billing web application in HTML, CSS, JavaScript, JSP and SQL, integrated with the Mexico City Metro's operating system.",
        stack: ["JavaScript", "JSP", "SQL", "Bootstrap"],
      },
      {
        title: "PaleoVox",
        role: "QA testing",
        period: "2026",
        description:
          "Taphonomic data augmentation backend: converts meshes into voxels, applies damage (compaction, erosion, rotation, fracture) and reconstructs the geometry. I contributed to the project's quality assurance (QA) testing.",
        stack: ["Python", "Open3D", "NumPy", "scikit-image"],
      },
      {
        title: "Paleo-CNN",
        role: "Lead developer",
        period: "2026 — present",
        description:
          "Classification of fossil remains from 3D meshes, using taphonomic data augmentation to offset the scarcity of specimens. Includes an internal web catalog of the dataset and the project's technical proposal; in development. Under the academic supervision of Dr. Jesús Alberto Díaz Cruz.",
        stack: ["Python", "Deep learning", "Open3D", "Next.js"],
      },
      {
        title: "Laboratory website",
        role: "Web development",
        period: "2026",
        description:
          "Bilingual Spanish/English site with its own visual identity, project pages and collaborator profiles.",
        stack: ["Next.js 16", "React 19", "TypeScript", "Vercel"],
        link: { label: "View site", href: "https://uiap.amarox.dev" },
      },
    ],
  },
  skills: {
    title: "Tools",
    lead: "What I use to build and analyze.",
    groups: [
      { title: "Languages", items: ["Python", "SQL", "JavaScript", "HTML/CSS"] },
      { title: "Data & ML", items: ["pandas", "NumPy", "scikit-learn", "XGBoost", "matplotlib"] },
      { title: "Web & backend", items: ["Next.js", "React", "JSP", "REST APIs"] },
      { title: "Databases", items: ["MySQL", "SQLite"] },
      { title: "Tools", items: ["Git", "Jupyter", "LaTeX", "VS Code"] },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Shall we collaborate? Write to me.",
    email: "zaidibanez@ciencias.unam.mx",
    location: "Mexico City",
    links: [
      { label: "GitHub", href: "https://github.com/azimstudio" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/zaid-iba%C3%B1ez-00a29b20b/" },
    ],
    cv: { label: "Download CV", href: "/cv/admin-zaid-ibanez-cv-en.pdf" },
  },
  footer: "Admin Zaid Ibáñez Martínez",
};

export type Dict = typeof es;

export const content: Record<Locale, Dict> = { es, en };
