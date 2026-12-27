import { Language, localized } from '../utils/translations';

export type AspectId = 'personal' | 'coder' | 'cientifico' | 'academico';

// Un resultado «estilo buscador». Lo usan las secciones (aspectos) y el buscador: una sola fuente de datos.
export interface ResultItem {
  title: Record<Language, string>;
  description: Record<Language, string>;
  url: string | Record<Language, string>; // texto que se ve encima del título, como la URL en Google
  href?: string; // enlace real; sin él, el título no se pinta como enlace
  demo?: string;
  image?: string; // captura propia en public/previews/ (si no hay, se usa la imagen de GitHub)
  year?: string;
  tags?: string; // palabras extra para el buscador (sin mostrar)
  aspect?: AspectId;
}

export const urlLabel = (url: ResultItem['url'], language: Language) =>
  typeof url === 'string' ? url : url[language];

const skills = localized('Habilidades técnicas', 'Technical skills');
const paused = localized('En mantenimiento', 'Under maintenance');

export const personalItems: ResultItem[] = [
  {
    title: localized("Alex Ynocencio (LimitCodev) - Portafolio Personal", "Alex Ynocencio (LimitCodev) - Personal Portfolio"),
    url: "limitcodev.github.io",
    href: "https://limitcodev.github.io/",
    description: localized("Estudiante de Ingeniería de Sistemas en la Universidad Nacional del Callao, en el Tercio Superior. Construyo pipelines de datos y sistemas de monitoreo en tiempo real.", "Systems Engineering student at Universidad Nacional del Callao, in the top third of my school. I build data pipelines and real-time monitoring systems."),
  },
  {
    title: localized("GitHub - LimitCodev", "GitHub - LimitCodev"),
    url: "github.com/LimitCodev",
    href: "https://github.com/LimitCodev",
    description: localized("Proyectos en Python, TypeScript, Rust, Dart y PHP: analítica de video, apps móviles, dashboards de datos y aplicaciones web.", "Projects in Python, TypeScript, Rust, Dart and PHP: video analytics, mobile apps, data dashboards and web applications."),
  },
  {
    title: localized("LinkedIn - Alex Ynocencio", "LinkedIn - Alex Ynocencio"),
    url: "linkedin.com/in/alex-ynocencio",
    href: "https://www.linkedin.com/in/alex-ynocencio",
    description: localized("Mi perfil profesional, con formación, certificaciones y proyectos.", "My professional profile, with education, certifications and projects."),
  },
  {
    title: localized("CTO - BlueTalk Innovation", "CTO - BlueTalk Innovation"),
    url: "bluetalk-beta.vercel.app",
    href: "https://bluetalk-beta.vercel.app",
    image: "/previews/bluetalk.webp",
    year: "2026-09",
    tags: "experiencia experience trabajo work startup emprendimiento jump chile",
    description: localized("Desde septiembre de 2026. Lidero la parte técnica de una app de comunicación aumentativa para niñas y niños con autismo, en un equipo de 5. Finalista de Jump Chile 2026.", "Since September 2026. I lead the technical side of an augmentative communication app for autistic children, in a team of 5. Finalist at Jump Chile 2026."),
  },
  {
    title: localized("ORCID - Alex Josue Ynocencio Callirgos", "ORCID - Alex Josue Ynocencio Callirgos"),
    url: "orcid.org/0009-0002-6066-2535",
    href: "https://orcid.org/0009-0002-6066-2535",
    tags: "investigación research",
    description: localized("Mi identificador de investigador: formación, afiliaciones y, más adelante, publicaciones.", "My researcher ID: education, affiliations and, later on, publications."),
  },
  {
    title: localized("Fiscalizador Distrital (FISDIS) - JNE", "District Inspector (FISDIS) - JNE"),
    url: "portal.jne.gob.pe",
    href: "https://portal.jne.gob.pe/",
    year: "2026-04",
    tags: "experiencia experience trabajo work elecciones elections",
    description: localized("Abril de 2026. Supervisión y control durante la jornada de elecciones generales, asegurando el cumplimiento de protocolos y normativas, y gestión de reportes digitales y documentación oficial.", "April 2026. Supervision and control during the general election day, ensuring compliance with protocols and regulations, and management of digital reports and official documentation."),
  },
  {
    title: localized("Idiomas y Habilidades de Comunicación", "Languages and Communication Skills"),
    url: localized("Idiomas", "Languages"),
    tags: "español spanish inglés english idiomas languages",
    description: localized("Español (Nativo), Inglés (Básico). Capacidad de comunicación técnica y colaboración en equipos multidisciplinarios.", "Spanish (Native), English (Elementary). Technical communication skills and collaboration in multidisciplinary teams."),
  },
];

export const coderItems: ResultItem[] = [
  {
    title: localized("Lenguajes de Programación", "Programming Languages"),
    url: "github.com/LimitCodev",
    href: "https://github.com/LimitCodev",
    tags: "lenguajes languages programación programming",
    description: localized("Python, TypeScript, JavaScript, Rust, SQL, Dart, PHP, C++, Kotlin, R.", "Python, TypeScript, JavaScript, Rust, SQL, Dart, PHP, C++, Kotlin, R."),
  },
  {
    title: localized("Backend", "Backend"),
    url: skills,
    tags: "api servidor server",
    description: localized("FastAPI, Flask, Axum (Rust), Node.js (Express), Next.js, CodeIgniter 4, REST, SSE, WebSockets.", "FastAPI, Flask, Axum (Rust), Node.js (Express), Next.js, CodeIgniter 4, REST, SSE, WebSockets."),
  },
  {
    title: localized("Frontend y Móvil", "Frontend and Mobile"),
    url: skills,
    tags: "web mobile android app",
    description: localized("React, Vite, Tailwind CSS, Three.js, Flutter, React Native (Expo), Electron.", "React, Vite, Tailwind CSS, Three.js, Flutter, React Native (Expo), Electron."),
  },
  {
    title: localized("Datos e Inteligencia Artificial", "Data and Artificial Intelligence"),
    url: skills,
    tags: "ia ai machine learning datos data bases de datos databases",
    description: localized("PostgreSQL (pgvector), MySQL, TiDB, DBeaver, pandas, NumPy, scikit-learn, LightGBM, XGBoost, PyTorch, YOLO, LLM, RAG, MCP, Power BI.", "PostgreSQL (pgvector), MySQL, TiDB, DBeaver, pandas, NumPy, scikit-learn, LightGBM, XGBoost, PyTorch, YOLO, LLM, RAG, MCP, Power BI."),
  },
  {
    title: localized("Nube y DevOps", "Cloud and DevOps"),
    url: skills,
    tags: "cloud nube devops amazon",
    description: localized("AWS (Lambda, ECS, S3, Bedrock), Terraform, GitHub Actions, Podman, Docker, Vercel, Azure, GCP.", "AWS (Lambda, ECS, S3, Bedrock), Terraform, GitHub Actions, Podman, Docker, Vercel, Azure, GCP."),
  },
  {
    title: localized("Pruebas y Herramientas", "Testing and Tools"),
    url: skills,
    tags: "pruebas tests testing herramientas tools linux",
    description: localized("pytest, Vitest, Playwright, Bruno (API), k6 (carga), AWS SAM (nube en local), Vim, Neovim, tmux, Git, GitHub CLI, lazygit, lazydocker, LaTeX.", "pytest, Vitest, Playwright, Bruno (API), k6 (load), AWS SAM (local cloud), Vim, Neovim, tmux, Git, GitHub CLI, lazygit, lazydocker, LaTeX."),
  },
  {
    title: localized("Linux, Redes y Seguridad", "Linux, Networking and Security"),
    url: skills,
    tags: "cifrado encryption vpn redes networks ciberseguridad cybersecurity contenedores",
    description: localized("Arch Linux, contenedores rootless, AppArmor, LUKS, Tailscale (VPN), Wireshark, Nmap.", "Arch Linux, rootless containers, AppArmor, LUKS, Tailscale (VPN), Wireshark, Nmap."),
  },
  {
    title: localized("IoT y Sistemas Embebidos", "IoT and Embedded Systems"),
    url: skills,
    tags: "iot embebidos embedded hardware",
    description: localized("ESP32, MicroPython, Arduino IDE, Arduino CLI.", "ESP32, MicroPython, Arduino IDE, Arduino CLI."),
  },
];

export const cientificoItems: ResultItem[] = [
  {
    title: localized("Detective del Perú - Tendencias climáticas con datos de la NASA", "Detective del Perú - Climate trends from NASA data"),
    url: "github.com/unac-team-challenges/nasa-challenge-frontend",
    href: "https://github.com/unac-team-challenges/nasa-challenge-frontend",
    demo: "https://detective-peru.vercel.app",
    image: "/previews/detective.webp",
    year: "2026-11",
    tags: "nasa hackathon hackaton space apps global nominee clima climate rust axum python estadistica",
    description: localized("Global Nominee del NASA Space Apps Challenge 2026. Tendencias de lluvia y vegetación por departamento con NASA POWER, GPM IMERG y MODIS, pruebas de Mann-Kendall y pendiente de Sen, y API en Rust (Axum).", "Global Nominee at NASA Space Apps Challenge 2026. Rain and vegetation trends for each region of Peru with NASA POWER, GPM IMERG and MODIS, Mann-Kendall tests and Sen's slope, and a Rust (Axum) API."),
  },
  {
    title: localized("VigiaCallao - Visión por computadora en tiempo real", "VigiaCallao - Real-time computer vision"),
    url: "github.com/LimitCodev/VigiaCallao",
    href: "https://github.com/LimitCodev/VigiaCallao",
    year: "2026-07",
    tags: "yolo vision computer callao video alertas alerts reto",
    description: localized("Detección con YOLO26n, seguimiento con BoT-SORT y monitor de permanencia en zonas restringidas del Puerto del Callao.", "YOLO26n detection, BoT-SORT tracking and dwell monitoring in restricted zones of the Port of Callao."),
  },
  {
    title: localized("Chica del Clima - Riesgo del aire por zona", "Chica del Clima - Air risk by zone"),
    url: "github.com/LimitCodev/2025_NASA_Space_Apps_Challenge",
    href: "https://github.com/LimitCodev/2025_NASA_Space_Apps_Challenge",
    year: "2025-10",
    tags: "nasa hackathon hackaton aire air",
    description: localized("Prototipo que estima el riesgo del aire por zona con el clima de Open-Meteo y un NO2 simulado, inspirado en NASA TEMPO.", "Prototype that estimates air risk by zone with Open-Meteo weather and simulated NO2, inspired by NASA TEMPO."),
  },
  {
    title: localized("Sistema de Monitoreo Sísmico con ESP32", "ESP32 Seismic Monitoring System"),
    url: paused,
    tags: "esp32 iot sismo earthquake",
    description: localized("🚧 En mantenimiento: pronto agregaré los detalles de este proyecto.", "🚧 Under maintenance: project details coming soon."),
  },
  {
    title: localized("Proyectos en GitHub", "Projects on GitHub"),
    url: "github.com/LimitCodev",
    href: "https://github.com/LimitCodev",
    description: localized("Repositorios públicos de analítica de video, apps móviles, dashboards de datos y aplicaciones web.", "Public repositories on video analytics, mobile apps, data dashboards and web applications."),
  },
];

// Orden por peso del logro o certificado, igual que en LinkedIn; no por fecha.
export const academicoItems: ResultItem[] = [
  {
    title: localized("Universidad Nacional del Callao - Ingeniería de Sistemas", "Universidad Nacional del Callao - Systems Engineering"),
    url: "unac.edu.pe",
    href: "https://www.unac.edu.pe/",
    year: "2024 - 2028",
    tags: "universidad university educación education tercio superior",
    description: localized("Cursando el grado de Bachiller, fin esperado en 2028. Tercio Superior en la Escuela Profesional de Ingeniería de Sistemas.", "Bachelor's degree in progress, expected 2028. Top third of the School of Systems Engineering."),
  },
  {
    title: localized("Logro - Finalista del Reto Callao Tech", "Achievement - Finalist, Reto Callao Tech"),
    url: "Congreso de la República del Perú (CCIT)",
    href: "https://drive.google.com/file/d/1hcyT9XxvSF03BhdMRCb-vInzagWpYaax/view",
    year: "2026-07",
    tags: "logros achievements vigiacallao competencia reto",
    description: localized("Finalista con VigiaCallao y certificado de reconocimiento de la Comisión de Ciencia, Innovación y Tecnología.", "Finalist with VigiaCallao, with a certificate of recognition from the Science, Innovation and Technology Committee."),
  },
  {
    title: localized("Logro - Finalista de Jump Chile 2026", "Achievement - Finalist, Jump Chile 2026"),
    url: "Centro de Innovación UC Anacleto Angelini",
    year: "2026-11",
    tags: "logros achievements bluetalk emprendimiento startup competencia",
    description: localized("Con BlueTalk: 3.er lugar en la semifinal y top 10 en la final presencial en Santiago, entre 20 equipos internacionales. Único equipo peruano, con estudiantes de la UNI, la UNMSM y la UNAC.", "With BlueTalk: 3rd place in the semifinal and top 10 at the in-person final in Santiago, among 20 international teams. The only Peruvian team, with students from UNI, UNMSM and UNAC."),
  },
  {
    title: localized("Participación - RobotiFest UCR 2026", "Participation - RobotiFest UCR 2026"),
    url: "Universidad de Costa Rica",
    href: "https://drive.google.com/file/d/14MnNvg5qXX1Gv09NsxWyM-RfBRHqhPAA/view",
    demo: "https://www.youtube.com/watch?v=nSi-YfAQgEY",
    year: "2026-10",
    tags: "certificado certificate bluetalk ucr costa rica robotica robotics proyectos abiertos open projects",
    description: localized("Certificado por participar con BlueTalk en la categoría Proyectos abiertos (19 al 23 de octubre de 2026).", "Certificate for taking part with BlueTalk in the Open Projects category (19 to 23 October 2026)."),
  },
  {
    title: localized("Logro - 1.er lugar en Lima y Global Nominee (NASA Space Apps Challenge 2026)", "Achievement - 1st place in Lima and Global Nominee (NASA Space Apps Challenge 2026)"),
    url: "spaceappschallenge.org",
    href: "https://www.spaceappschallenge.org/2026/find-a-team/deletephp/",
    demo: "https://detective-peru.vercel.app",
    image: "/previews/detective.webp",
    year: "2026-11",
    tags: "logros achievements hackathon hackaton nasa detective",
    description: localized("Con Detective del Perú (equipo DeletePHP): primer lugar en la sede Lima, compartido con OrbitaFire, y pase a la evaluación global de la NASA. Con certificado Galactic Problem Solver.", "With Detective del Perú (team DeletePHP): first place at the Lima local event, shared with OrbitaFire, and selected for NASA's global judging. With a Galactic Problem Solver certificate."),
  },
  {
    title: localized("Logro - Finalista de Data League 2026", "Achievement - Finalist, Data League 2026"),
    url: "FIEECS · Universidad Nacional de Ingeniería (UNI)",
    href: "https://github.com/unac-team-challenges/dl2026-reto2-frontend",
    year: "2026-12",
    tags: "logros achievements datathon competencia competition credito credit machine learning",
    description: localized("Equipo de 4. Superamos la semifinal y competimos en la Gran Final entre 6 equipos, con un modelo de demanda de crédito de consumo y una app web que prioriza a quién llamar.", "Team of 4. We got through the semifinal and competed in the Grand Final among 6 teams, with a consumer credit demand model and a web app that ranks who to call first."),
  },
  {
    title: localized("Logro - Galactic Problem Solver (NASA Space Apps Challenge)", "Achievement - Galactic Problem Solver (NASA Space Apps Challenge)"),
    url: "spaceappschallenge.org",
    href: "https://www.spaceappschallenge.org/",
    year: "2025-10",
    tags: "logros achievements hackathon hackaton nasa chica del clima certificado",
    description: localized("Certificado por participar con Chica del Clima, un dashboard de calidad del aire.", "Certificate for taking part with Chica del Clima, an air-quality dashboard."),
  },
  {
    title: localized("Gestión de Proyectos basado en el PMBOK® 8.ª Edición", "Project Management based on the PMBOK® 8th Edition"),
    url: "Colegio de Ingenieros del Perú (CIP)",
    year: "2026-06",
    tags: "certificado certificación certification pmbok cip gestión management",
    description: localized("Certificado del Colegio de Ingenieros del Perú en gestión de proyectos.", "Project management certificate from the Peruvian Engineers Association (CIP)."),
  },
  {
    title: localized("Bootcamp Azure AI Engineer Associate", "Azure AI Engineer Associate Bootcamp"),
    url: "Código Facilito",
    year: "2025-10",
    tags: "certificación certification microsoft azure ia ai",
    description: localized("Bootcamp de preparación en soluciones de inteligencia artificial sobre Microsoft Azure.", "Preparation bootcamp on artificial intelligence solutions on Microsoft Azure."),
  },
  {
    title: localized("Primeros Pasos en GCP", "First Steps on GCP"),
    url: "BigData Academy",
    year: "2025-10",
    tags: "certificación certification google cloud",
    description: localized("Curso introductorio de Google Cloud Platform.", "Introductory Google Cloud Platform course."),
  },
  {
    title: localized("Módulos del PMBOK 8 - Netcram", "PMBOK 8 modules - Netcram"),
    url: "Netcram Consultores",
    year: "2026-06",
    tags: "certificado certificación certification pmbok gestión management",
    description: localized("Tres certificados: Sistema de Entrega de Valor y Principios; Dominios de Desempeño; y Procesos, Adaptación, IA y Gestión Contextual.", "Three certificates: Value Delivery System and Principles; Performance Domains; and Processes, Tailoring, AI and Contextual Management."),
  },
  {
    title: localized("CTIC-UNI - Programación, Datos y Ciberseguridad", "CTIC-UNI - Programming, Data and Cybersecurity"),
    url: "CTIC-UNI",
    year: "2024 - 2025",
    tags: "certificado certificación certification python sql power bi datos data seguridad security",
    description: localized("Nueve cursos: Python Básico e Intermedio (2025); SQL Server 1 y 2, Power BI Básico e Intermedio, Ciencia de Datos 1, Pentesting contra Aplicaciones Web y Ethical Hacking (2024).", "Nine courses: Basic and Intermediate Python (2025); SQL Server 1 and 2, Basic and Intermediate Power BI, Data Science 1, Web Application Penetration Testing and Ethical Hacking (2024)."),
  },
  {
    title: localized("Platzi - Frontend y Control de Versiones", "Platzi - Frontend and Version Control"),
    url: "Platzi",
    year: "2025-03",
    tags: "certificación certification git github frontend",
    description: localized("Curso Frontend Developer y Curso de Git y GitHub.", "Frontend Developer course and Git and GitHub course."),
  },
  {
    title: localized("Python (Basic) Certificate", "Python (Basic) Certificate"),
    url: "HackerRank",
    href: "https://www.hackerrank.com/certificates/aa11fee4baa6",
    year: "2025-07",
    tags: "certificado certificación certification python hackerrank",
    description: localized("Certificado de Python de HackerRank, verificable en línea.", "HackerRank Python certificate, verifiable online."),
  },
  {
    title: localized("Participaciones - Hackathon IA PUCP, HACK[CIS] UNI y Torneo Peruano de Programación", "Participation - Hackathon IA PUCP, HACK[CIS] UNI and Peruvian Programming Tournament"),
    url: "PUCP · IEEE CIS UNI · UPC",
    year: "2026-12",
    tags: "alli pucp hackathon hackaton programación competitiva competitive programming tpp",
    description: localized("Participante en la Hackathon IA PUCP 2026 con Alli (diciembre de 2026), en la HACK[CIS] UNI (noviembre de 2025) y en el Torneo Peruano de Programación de la UPC (julio de 2025).", "Participant at Hackathon IA PUCP 2026 with Alli (December 2026), at HACK[CIS] UNI (November 2025) and at the UPC Peruvian Programming Tournament (July 2025)."),
  },
];

export const aspectItems: Record<AspectId, ResultItem[]> = {
  personal: personalItems,
  coder: coderItems,
  cientifico: cientificoItems,
  academico: academicoItems,
};
