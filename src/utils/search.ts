import type { Language } from './translations';

// Minúsculas, sin tildes y «th» → «t»: así «Hackatón», «hackaton» y «hackathon» buscan lo mismo.
export const normalize = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/th/g, 't');

// Cada palabra de la búsqueda debe aparecer en el texto (como un buscador).
export const matches = (query: string, text: string) => {
  const haystack = normalize(text);
  return normalize(query).split(/\s+/).filter(Boolean).every((word) => haystack.includes(word));
};

const yearMonth = (year?: string) => year?.match(/(\d{4})(?:-(\d{2}))?/);

// Clave numérica para ordenar por fecha (más reciente primero). Sin fecha va al final.
// ponytail: solo entiende AAAA y AAAA-MM; si aparecen otros formatos, normalizar los datos.
export const dateKey = (year?: string) => {
  const m = yearMonth(year);
  return m ? Number(m[1]) * 100 + Number(m[2] ?? 0) : -1;
};

// «2026-11» → «nov 2026» en el idioma de la página. Lo demás se muestra tal cual.
export const displayYear = (year: string, language: Language) => {
  const m = year.match(/^(\d{4})-(\d{2})/);
  if (!m) return year;
  return new Date(Number(m[1]), Number(m[2]) - 1).toLocaleDateString(language, { month: 'short', year: 'numeric' });
};

// Imagen de vista previa que GitHub genera para cualquier repo público (la misma que sale al compartir el enlace).
export const githubImage = (href?: string) => {
  const m = href?.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/);
  return m ? `https://opengraph.githubassets.com/portafolio/${m[1]}/${m[2]}` : undefined;
};

export const hostOf = (href: string) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
