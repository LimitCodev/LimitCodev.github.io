import type { Language } from '../../utils/translations';
import type { AspectId } from '../../data/aspects';
import { searchIndex, searchText } from '../../data/searchIndex';
import { matches } from '../../utils/search';
import { ResultList } from './ResultList';

interface SearchResultsProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
  query: string;
  onOpenAspect: (aspect: AspectId) => void;
}

export function SearchResults({ isDark, language, t, query, onOpenAspect }: SearchResultsProps) {
  const muted = `max-w-4xl mx-auto px-8 py-12 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`;
  if (!query.trim()) return <p className={muted}>{t('enterSearch')}</p>;

  const results = searchIndex.filter((item) => matches(query, searchText(item, language)));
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
