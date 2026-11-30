import type { Language } from '../../utils/translations';
import { projects } from '../../data/projects';
import { platforms } from '../../data/platforms';
import { aspectItems, AspectId, ResultItem, urlLabel } from '../../data/aspects';
import { hostOf, matches } from '../../utils/search';
import { ResultList } from './ResultList';

interface SearchResultsProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
  query: string;
  onOpenAspect: (aspect: AspectId) => void;
}

// Índice del buscador: proyectos + los resultados de cada sección + plataformas.
// Sin listas duplicadas: si cambia un dato en src/data, el buscador lo encuentra solo.
const index: ResultItem[] = [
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

// Se busca en el idioma visible y en inglés, para que «hackathon» o «vision» funcionen en cualquier idioma.
const searchText = (item: ResultItem, language: Language) =>
  [item.title[language], item.title.en, item.description[language], item.description.en,
   urlLabel(item.url, language), item.year, item.tags].join(' ');

export function SearchResults({ isDark, language, t, query, onOpenAspect }: SearchResultsProps) {
  const muted = `max-w-4xl mx-auto px-8 py-12 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`;
  if (!query.trim()) return <p className={muted}>{t('enterSearch')}</p>;

  const results = index.filter((item) => matches(query, searchText(item, language)));
  if (results.length === 0) return <p className={muted}>{t('noResults').replace('{q}', query)}</p>;

  return (
    <ResultList
      items={results}
      isDark={isDark}
      language={language}
      t={t}
      onOpenAspect={onOpenAspect}
      header={
        <div className={`mb-4 text-sm ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
          {t('resultsCount').replace('{n}', String(results.length))}
        </div>
      }
    />
  );
}
