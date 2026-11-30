import { Language, localized } from '../utils/translations';

export interface Project {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  aspect: 'personal' | 'coder' | 'cientifico' | 'academico';
  link: string;
  demo?: string; // demo en vivo, si existe
  year: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "lukia",
    title: localized("LukIA - Finanzas personales con IA", "LukIA - AI personal finance"),
    description: localized("App de finanzas personales con IA para universitarios peruanos, hecha en Expo / React Native con TypeScript.", "AI-powered personal finance app for Peruvian university students, built with Expo / React Native and TypeScript."),
    aspect: "coder",
    link: "https://github.com/lukia-app/lukia",
    demo: "https://limitcodev.github.io/lukia/",
    year: "2026-11",
  },
  {
    id: "detective-del-peru",
    title: localized("Detective del Perú - NASA Space Apps Challenge 2026", "Detective del Perú - NASA Space Apps Challenge 2026"),
    description: localized("Tendencias climáticas por departamento del Perú con datos satelitales de la NASA: pruebas de Mann-Kendall y pendiente de Sen con corrección de Benjamini-Hochberg, API de solo lectura en Rust (Axum) y procesamiento en Python con NASA POWER y GPM IMERG. Nominado por la sede local para la evaluación global (Global Nominee).", "Climate trends for each region of Peru from NASA satellite data: Mann-Kendall tests and Sen's slope with Benjamini-Hochberg correction, a read-only Rust (Axum) API and Python processing with NASA POWER and GPM IMERG. Nominated by the local event for global judging (Global Nominee)."),
    aspect: "cientifico",
    link: "https://github.com/unac-team-challenges/nasa-challenge-frontend",
    demo: "https://detective-peru.vercel.app",
    year: "2026-11",
  },
  {
    id: "datafest-2026",
    title: localized("Modelo de propensión - BCP DataFest 2026", "Propensity model - BCP DataFest 2026"),
    description: localized("Modelo que estima la probabilidad de conversión de clientes bancarios: pipeline en Python con LightGBM, Gini de 0,2479 en el mes reservado para validación (línea base: 0,2256).", "Model that predicts how likely bank customers are to convert: Python pipeline with LightGBM, Gini of 0.2479 on the held-out month (baseline: 0.2256)."),
    aspect: "cientifico",
    link: "https://github.com/LimitCodev/pipeline-datafest-2026",
    year: "2026-10",
  },
  {
    id: "vigia-callao",
    title: localized("VigiaCallao - Reto Callao Tech 2026", "VigiaCallao - Reto Callao Tech 2026"),
    description: localized("Centro de control que vigila zonas restringidas del Puerto del Callao con analítica de video en tiempo real. En un equipo de 3 me encargué del módulo de machine learning: detección con YOLO26n, seguimiento con BoT-SORT, monitor de permanencia en zona y envío de alertas a una consola en Flutter, sobre un backend Flask con Socket.IO. Finalista del Reto Callao Tech 2026, con certificado de reconocimiento de la Comisión de Ciencia, Innovación y Tecnología del Congreso del Perú.", "Control centre that watches restricted zones of the Port of Callao with real-time video analytics. In a team of 3 I owned the machine learning module: YOLO26n detection, BoT-SORT tracking, zone-dwell monitoring and alerts sent to a Flutter operator console over a Flask and Socket.IO backend. Finalist at Reto Callao Tech 2026, with a certificate of recognition from the Science, Innovation and Technology Committee of the Congress of Peru."),
    aspect: "cientifico",
    link: "https://github.com/LimitCodev/VigiaCallao",
    year: "2026-07-01",
  },
  {
    id: "bluetalk",
    title: localized("BlueTalk - Comunicación aumentativa", "BlueTalk - Augmentative communication"),
    description: localized("App Android de comunicación aumentativa y alternativa para niños autistas: pictogramas con voz, juegos, rutinas diarias, bienestar y modo de acompañamiento para padres. Hecha con Flutter para funcionar 100% offline en celulares de bajos recursos, con 435 pruebas automatizadas y API en Rust. Soy CTO de BlueTalk Innovation (equipo de 5). Finalista de Jump Chile 2026: 3.er lugar en la semifinal y top 10 en la final presencial en Santiago (20 equipos); único equipo de Perú.", "Android augmentative and alternative communication app for autistic children: pictograms with voice, games, daily routines, wellbeing and a companion mode for parents. Built with Flutter to run 100% offline on low-end phones, with 435 automated tests and a Rust API. I am the CTO of BlueTalk Innovation (team of 5). Finalist at Jump Chile 2026: 3rd place in the semifinal and top 10 at the in-person final in Santiago (20 teams); the only team from Peru."),
    aspect: "coder",
    link: "https://github.com/LimitCodev/BlueTalk",
    demo: "https://bluetalk-beta.vercel.app",
    year: "2026-11-03",
  },
  {
    id: "cine",
    title: localized("CINEsesitasVerlas", "CINEsesitasVerlas"),
    description: localized("Aplicación web en PHP y MySQL para buscar películas reales con APIs públicas vía Ajax, ver su tráiler oficial y armar una cartelera personal con CRUD, buscador y paginador.", "PHP and MySQL web app to search real films through public APIs with Ajax, watch their official trailer and build a personal listing with CRUD, search and pagination."),
    aspect: "academico",
    link: "https://github.com/LimitCodev/CINEsesitasVerlas",
    year: "2026-10-19",
  },
  {
    id: "golero",
    title: localized("GOLERO - Sistema Web Mundial 2026", "GOLERO - World Cup 2026 Web System"),
    description: localized("Sistema web sobre el Mundial de Fútbol 2026 con arquitectura MVC en PHP y MySQL: equipos, jugadores, partidos, estadísticas, noticias y panel de administración.", "Web system about the 2026 FIFA World Cup with an MVC architecture in PHP and MySQL: teams, players, matches, statistics, news and an admin panel."),
    aspect: "academico",
    link: "https://github.com/LimitCodev/GOLER-",
    year: "2026-07-19",
  },
  {
    id: "unacedula",
    title: localized("UNACedula - Sistema Electoral Universitario", "UNACedula - University Election System"),
    description: localized("Sistema electoral universitario con vistas para votante, mesa y estadísticas, backend en Node.js y base de datos SQL.", "University election system with voter, polling station and statistics views, a Node.js backend and a SQL database."),
    aspect: "academico",
    link: "https://github.com/LimitCodev/UNACedula",
    demo: "https://unacedula.vercel.app",
    year: "2026-06-23",
  },
  {
    id: "mimo-project",
    title: localized("Mimo Project - Quantum Computing Fundamentals", "Mimo Project - Quantum Computing Fundamentals"),
    description: localized("🚧 En mantenimiento: pronto agregaré los detalles de este proyecto.", "🚧 Under maintenance: project details coming soon."),
    aspect: "coder",
    link: "https://github.com/LimitCodev/Mimo-Project-1",
    year: "2026-04-06",
  },
  {
    id: "unac-library",
    title: localized("UNAC Digital Library", "UNAC Digital Library"),
    description: localized("🚧 En mantenimiento: pronto agregaré los detalles de este proyecto.", "🚧 Under maintenance: project details coming soon."),
    aspect: "academico",
    link: "https://github.com/LimitCodev/unac-digital-library",
    year: "2025-12-06",
  },
  {
    id: "pio-music",
    title: localized("PIO-Music - Personal Challenge", "PIO-Music - Personal Challenge"),
    description: localized("🚧 En mantenimiento: pronto agregaré los detalles de este proyecto.", "🚧 Under maintenance: project details coming soon."),
    aspect: "coder",
    link: "https://github.com/LimitCodev/PIO-Music---Personal-Challenge",
    year: "2025-11-30",
  },
  {
    id: "hack-cis-ieee",
    title: localized("HACK[CIS] UNI 2025 - IEEE CIS UNI", "HACK[CIS] UNI 2025 - IEEE CIS UNI"),
    description: localized("Proyecto para la HACK[CIS] UNI 2025: modelo de machine learning para optimizar el tiempo de aprendizaje del estudiante universitario mediante servicios personalizados.", "Project for HACK[CIS] UNI 2025: a machine learning model to optimise university students' learning time through personalised services."),
    aspect: "academico",
    link: "https://github.com/LimitCodev/HACK-CIS_UNI_2025-IEEE_CIS_UNI",
    year: "2025-11-03",
  },
  {
    id: "chica-del-clima",
    title: localized("Chica del Clima - NASA Space Apps Challenge", "Chica del Clima - NASA Space Apps Challenge"),
    description: localized("Dashboard que convierte datos oficiales de calidad del aire en un nivel de riesgo para poblaciones vulnerables. En un equipo de 4 me encargué del backend: integré y normalicé NASA TEMPO, OpenAQ y Open-Meteo, con NO2 troposférico, PM2.5 y AQI, pronóstico a 24 horas y análisis de vulnerabilidad por zona. Certificado Galactic Problem Solver.", "Dashboard that turns official air-quality data into a risk level for vulnerable groups. In a team of 4 I owned the backend: I integrated and normalised NASA TEMPO, OpenAQ and Open-Meteo, with tropospheric NO2, PM2.5 and AQI, 24-hour forecasts and vulnerability analysis by zone. Galactic Problem Solver certificate."),
    aspect: "cientifico",
    link: "https://github.com/LimitCodev/2025_NASA_Space_Apps_Challenge",
    year: "2025-10-05",
  },
  {
    id: "seismic-monitoring",
    title: localized("Sistema de Monitoreo Sísmico con ESP32", "ESP32 Seismic Monitoring System"),
    description: localized("🚧 En mantenimiento: pronto agregaré los detalles de este proyecto.", "🚧 Under maintenance: project details coming soon."),
    aspect: "cientifico",
    link: "",
    year: "2025",
  },
];
