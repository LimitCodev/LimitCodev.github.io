import type { Language } from '../../utils/translations';
import type { AspectId } from '../../data/aspects';
import { searchIndex, searchText } from '../../data/searchIndex';
import { matches } from '../../utils/search';
import { NoResults } from './NoResults';
import { ResultList } from './ResultList';

interface SearchResultsProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
  query: string;
  onOpenAspect: (aspect: AspectId) => void;
  onSearch: (text: string) => void;
  panel: React.ReactNode;
}

export function SearchResults({ isDark, language, t, query, onOpenAspect, onSearch, panel }: SearchResultsProps) {
  const start = performance.now();
  const results = searchIndex.filter((item) => matches(query, searchText(item, language)));
  const seconds = Math.max((performance.now() - start) / 1000, 0.001);
  if (!results.length) return <NoResults query={query} isDark={isDark} t={t} onSearch={onSearch} />;

  return (
    <ResultList
      key={query}
      items={results}
      panel={panel}
      isDark={isDark}
      language={language}
      t={t}
      onOpenAspect={onOpenAspect}
      header={
        <div className={`mb-4 text-sm ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
          {t('resultsCount').replace('{n}', String(results.length))} ({seconds.toLocaleString(language, { maximumFractionDigits: 3 })} s)
        </div>
      }
    />
  );
}
