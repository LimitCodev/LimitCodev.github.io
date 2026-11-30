import type { Language } from '../utils/translations';
import { projects } from './projects';
import { platforms } from './platforms';
import { aspectItems, AspectId, ResultItem, urlLabel } from './aspects';
import { hostOf } from '../utils/search';

// Índice del buscador: proyectos + los resultados de cada sección + plataformas.
// Sin listas duplicadas: si cambia un dato en src/data, el buscador lo encuentra solo.
export const searchIndex: ResultItem[] = [
  ...projects.map((p): ResultItem => ({
    title: p.title,
    description: p.description,
    url: p.link ? hostOf(p.link) : p.demo ? hostOf(p.demo) : p.title.es,
    href: p.link || p.demo,
    demo: p.link ? p.demo : undefined,
    year: p.year,
    image: p.image,
    tags: p.tags,
    aspect: p.aspect,
  })),
  ...(Object.entries(aspectItems) as [AspectId, ResultItem[]][]).flatMap(([aspect, items]) =>
    items.map((item) => ({ ...item, aspect })),
  ),
  ...platforms.map((p): ResultItem => ({
      title: { es: p.name, en: p.name, pt: p.name, de: p.name, fr: p.name, it: p.name, hi: p.name },
      description: Object.fromEntries(
        Object.entries(p.stats).map(([lang, stats]) => [lang, stats.join(', ')]),
      ) as Record<Language, string>,
      url: p.url ? hostOf(p.url) : p.name,
      href: p.url || undefined,
      tags: 'plataforma platform programacion competitiva competitive programming',
      aspect: 'coder',
    })),
];

// Texto en el que se busca: idioma visible + inglés, para que «hackathon» o «vision» funcionen en cualquier idioma.
export const searchText = (item: ResultItem, language: Language) =>
  [item.title[language], item.title.en, item.description[language], item.description.en,
   urlLabel(item.url, language), item.year, item.tags].join(' ');
