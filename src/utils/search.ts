import type { Language } from './translations';

// Minúsculas, sin tildes y «th» → «t»: así «Hackatón», «hackaton» y «hackathon» buscan lo mismo.
export const normalize = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/th/g, 't');

// Cada palabra de la búsqueda debe aparecer en el texto (como un buscador). Las de 1 o 2 letras, al inicio de una
// palabra: si no, «ia» saldría en «categoría» y «r» en todo. «lang:rust year:2026» equivale a «rust 2026».
export const matches = (query: string, text: string) => {
  const haystack = normalize(text);
  const words = haystack.split(/[^\p{L}\p{N}+#]+/u);
  return normalize(query).replace(/(^|\s)(lang|year):/g, '$1').split(/\s+/).filter(Boolean).every((word) =>
    word.length < 3 ? words.some((w) => w.startsWith(word)) : haystack.includes(word));
};

const yearMonth = (year?: string) => year?.match(/(\d{4})(?:-(\d{2}))?/);

// Clave numérica para ordenar por fecha (más reciente primero). Sin fecha va al final.
// Límite: solo entiende AAAA y AAAA-MM; si aparecen otros formatos, normalizar los datos.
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

// Distancia de edición, para «Quizás quisiste decir».
const distance = (a: string, b: string) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + Number(a[i - 1] !== b[j - 1]));
    }
    row = next;
  }
  return row[b.length];
};

// La palabra conocida más parecida a una mal escrita; undefined si ninguna está a 2 letras o menos.
export const suggest = (query: string, texts: string[]) => {
  const q = normalize(query.trim());
  if (q.length < 4 || q.includes(' ')) return undefined;
  let best: string | undefined;
  let min = 3;
  for (const word of new Set(texts.join(' ').split(/[^\p{L}\p{N}]+/u))) {
    if (word.length < 4) continue;
    const d = distance(q, normalize(word));
    if (d < min) { min = d; best = word; }
  }
  return best;
};
