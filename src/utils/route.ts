// La vista va en la URL, como en Google: ?q= búsqueda, ?s= sección, ?hl= idioma.
// Así funcionan recargar, «Atrás» y compartir un resultado.
export const SECTIONS = ['allProjects', 'images', 'personal', 'coder', 'cientifico', 'academico'] as const;
export type View = 'home' | 'search' | (typeof SECTIONS)[number];
export interface Route { view: View; q: string }

export function parseRoute(search: string): Route {
  const params = new URLSearchParams(search);
  const q = params.get('q')?.trim() ?? '';
  const section = SECTIONS.find((s) => s === params.get('s'));
  return { view: section ?? (q ? 'search' : 'home'), q };
}

export function routeUrl({ view, q }: Route, hl: string | null): string {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (view !== 'home' && view !== 'search') params.set('s', view);
  if (hl) params.set('hl', hl);
  const text = params.toString();
  return text ? `/?${text}` : '/';
}
