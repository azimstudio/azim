// Textos del sitio en ES/EN.
// Datos verificados: nombre, correo institucional, formación y proyectos del Instituto de Geología.
// Los campos marcados con TODO deben completarse con el CV/LinkedIn antes de publicar.

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export function hasLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

const es = {
  meta: {
    title: "Admin Zaid Ibañez Martínez · Software científico",
    description:
      "Estudiante de Física en la UNAM. Desarrollo herramientas para digitalizar, visualizar y analizar fósiles en 3D.",
  },
  nav: {
    about: "Sobre mí",
    timeline: "Trayectoria",
    projects: "Proyectos",
    skills: "Herramientas",
    contact: "Contacto",
    theme: "Cambiar tema claro/oscuro",
    home: "Admin Zaid, inicio",
    lang: "Ver en inglés",
  },
  hero: {
    eyebrow: "Paleontología computacional",
    name: "Admin Zaid Ibañez Martínez",
    role: "Desarrollador de software científico",
    tagline: "Del fósil al píxel.",
    lead: "Estudiante de Física en la UNAM. Construyo herramientas abiertas para digitalizar, visualizar y analizar fósiles en 3D.",
    ctaProjects: "Ver proyectos",
    ctaContact: "Contacto",
    location: "Ciudad de México",
    status: "UNAM · Instituto de Geología",
  },
  about: {
    title: "Sobre mí",
    lead: "Física y software al servicio del registro fósil.",
    paragraphs: [
      "Estudio la Licenciatura en Física en la Facultad de Ciencias de la UNAM y colaboro en el laboratorio de inteligencia artificial en paleontología del Instituto de Geología, donde desarrollo software científico para el estudio de fósiles en tres dimensiones.",
      "Mi trabajo combina desarrollo web, procesamiento de mallas 3D y análisis de datos. Me interesa que las herramientas científicas sean accesibles: que cualquier investigador pueda cargar un fósil, explorarlo y descargarlo sin instalar software especializado.",
    ],
    facts: [
      { label: "Formación", value: "Licenciatura en Física, Facultad de Ciencias, UNAM" },
      { label: "Adscripción", value: "Instituto de Geología, UNAM" },
      { label: "Ubicación", value: "Ciudad de México" },
      { label: "Correo", value: "zaidibanez@ciencias.unam.mx" },
    ],
  },
  timeline: {
    title: "Trayectoria",
    lead: "Investigación, desarrollo y formación.",
    items: [
      {
        period: "2026 — presente",
        role: "Desarrollador",
        org: "Laboratorio de Inteligencia Artificial en Paleontología",
        place: "Instituto de Geología, UNAM",
        bullets: [
          "Desarrollo del sitio institucional bilingüe y de herramientas de software científico.",
          "Colaboración en el ecosistema PaleoVox para el aumento de datos tafonómico.",
        ],
      },
      {
        period: "En curso",
        role: "Licenciatura en Física",
        org: "Facultad de Ciencias",
        place: "UNAM",
        bullets: ["Formación en física computacional, análisis de datos y métodos numéricos."],
      },
      {
        period: "2026",
        role: "Primer autor",
        org: "Paleo-Mesh",
        place: "Proyecto de investigación",
        bullets: ["Visualizador web de mallas 3D para fósiles con biblioteca digital integrada."],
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
          "Visualizador web de mallas 3D para fósiles con biblioteca digital integrada: carga, rotación, cortes y metadatos paleontológicos sin instalar software.",
        stack: ["Next.js", "React", "Three.js", "Supabase", "AWS S3"],
        link: { label: "Ver repositorio", href: "https://github.com/PaleoVox/PaleoMesh" },
      },
      {
        title: "PaleoVox",
        role: "Colaborador",
        period: "2026",
        description:
          "Backend de aumento de datos tafonómico: convierte mallas en vóxeles, aplica daño (compactación, erosión, rotación, fractura) y reconstruye la geometría.",
        stack: ["Python", "Open3D", "NumPy", "scikit-image"],
      },
      {
        title: "Paleo-CNN",
        role: "Colaborador",
        period: "2026 — presente",
        description:
          "Clasificación de restos fósiles a partir de mallas 3D, con aumento de datos tafonómico para compensar la escasez de especímenes.",
        stack: ["Python", "Aprendizaje profundo", "Ozboneviz"],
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
      { title: "Lenguajes", items: ["Python", "TypeScript", "JavaScript", "HTML/CSS"] },
      { title: "Web", items: ["Next.js", "React", "Vercel"] },
      { title: "Datos y 3D", items: ["NumPy", "pandas", "Open3D", "Three.js"] },
      { title: "Entorno", items: ["Git", "Linux", "Jupyter"] },
    ],
  },
  contact: {
    title: "Contacto",
    lead: "¿Colaboramos? Escríbeme.",
    email: "zaidibanez@ciencias.unam.mx",
    location: "Ciudad de México",
    links: [
      { label: "GitHub", href: "https://github.com/azim02cuco" },
      // TODO: añadir LinkedIn cuando esté listo.
    ],
    cv: null as null | { label: string; href: string },
  },
  footer: "Admin Zaid Ibañez Martínez",
};

const en: typeof es = {
  meta: {
    title: "Admin Zaid Ibañez Martínez · Scientific software",
    description:
      "Physics student at UNAM. I build tools to digitize, visualize and analyze fossils in 3D.",
  },
  nav: {
    about: "About",
    timeline: "Timeline",
    projects: "Projects",
    skills: "Tools",
    contact: "Contact",
    theme: "Toggle light/dark theme",
    home: "Admin Zaid, home",
    lang: "View in Spanish",
  },
  hero: {
    eyebrow: "Computational paleontology",
    name: "Admin Zaid Ibañez Martínez",
    role: "Scientific software developer",
    tagline: "From fossil to pixel.",
    lead: "Physics student at UNAM. I build open tools to digitize, visualize and analyze fossils in 3D.",
    ctaProjects: "View projects",
    ctaContact: "Contact",
    location: "Mexico City",
    status: "UNAM · Institute of Geology",
  },
  about: {
    title: "About",
    lead: "Physics and software in the service of the fossil record.",
    paragraphs: [
      "I am studying Physics at the School of Sciences of UNAM and collaborate at the artificial intelligence in paleontology laboratory of the Institute of Geology, where I build scientific software for the study of fossils in three dimensions.",
      "My work combines web development, 3D mesh processing and data analysis. I care about making scientific tools accessible: anyone should be able to load a fossil, explore it and download it without installing specialized software.",
    ],
    facts: [
      { label: "Education", value: "B.Sc. in Physics, School of Sciences, UNAM" },
      { label: "Affiliation", value: "Institute of Geology, UNAM" },
      { label: "Location", value: "Mexico City" },
      { label: "Email", value: "zaidibanez@ciencias.unam.mx" },
    ],
  },
  timeline: {
    title: "Timeline",
    lead: "Research, development and training.",
    items: [
      {
        period: "2026 — present",
        role: "Developer",
        org: "Artificial Intelligence in Paleontology Laboratory",
        place: "Institute of Geology, UNAM",
        bullets: [
          "Development of the bilingual institutional site and scientific software tools.",
          "Collaboration on the PaleoVox ecosystem for taphonomic data augmentation.",
        ],
      },
      {
        period: "In progress",
        role: "B.Sc. in Physics",
        org: "School of Sciences",
        place: "UNAM",
        bullets: ["Training in computational physics, data analysis and numerical methods."],
      },
      {
        period: "2026",
        role: "First author",
        org: "Paleo-Mesh",
        place: "Research project",
        bullets: ["Web viewer of 3D fossil meshes with an integrated digital library."],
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
          "Web viewer for 3D fossil meshes with an integrated digital library: load, rotate, slice and read paleontological metadata without installing software.",
        stack: ["Next.js", "React", "Three.js", "Supabase", "AWS S3"],
        link: { label: "View repository", href: "https://github.com/PaleoVox/PaleoMesh" },
      },
      {
        title: "PaleoVox",
        role: "Collaborator",
        period: "2026",
        description:
          "Taphonomic data augmentation backend: converts meshes into voxels, applies damage (compaction, erosion, rotation, fracture) and reconstructs the geometry.",
        stack: ["Python", "Open3D", "NumPy", "scikit-image"],
      },
      {
        title: "Paleo-CNN",
        role: "Collaborator",
        period: "2026 — present",
        description:
          "Classification of fossil remains from 3D meshes, using taphonomic data augmentation to offset the scarcity of specimens.",
        stack: ["Python", "Deep learning", "Ozboneviz"],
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
      { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "HTML/CSS"] },
      { title: "Web", items: ["Next.js", "React", "Vercel"] },
      { title: "Data & 3D", items: ["NumPy", "pandas", "Open3D", "Three.js"] },
      { title: "Environment", items: ["Git", "Linux", "Jupyter"] },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Shall we collaborate? Write to me.",
    email: "zaidibanez@ciencias.unam.mx",
    location: "Mexico City",
    links: [{ label: "GitHub", href: "https://github.com/azim02cuco" }],
    cv: null as null | { label: string; href: string },
  },
  footer: "Admin Zaid Ibañez Martínez",
};

export type Dict = typeof es;

export const content: Record<Locale, Dict> = { es, en };
