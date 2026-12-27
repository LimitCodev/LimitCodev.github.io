import type { Language } from '../../utils/translations';
import type { AspectId } from '../../data/aspects';
import { searchIndex, searchText } from '../../data/searchIndex';
import { matches, normalize } from '../../utils/search';
import { NoResults } from './NoResults';
import { ResultList } from './ResultList';

// Respuesta directa: estas búsquedas muestran la ficha, que tiene los botones de CV y contacto.
const ABOUT_ME = ['cv', 'curriculum', 'curriculo', 'curriculum vitae', 'resume', 'lebenslauf', 'contacto', 'contact', 'correo', 'email', 'kontakt', 'contato', 'contatto', 'alex', 'alex ynocencio', 'limitcodev'];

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
  const direct = ABOUT_ME.includes(normalize(query));
  if (!results.length) return direct
    ? <div className="w-full max-w-md mx-auto px-4 py-8">{panel}</div>
    : <NoResults query={query} isDark={isDark} t={t} onSearch={onSearch} />;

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
        <>
        {direct && <div className="mb-8 lg:hidden">{panel}</div>}
        <div className={`mb-4 text-sm ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
          {t('resultsCount').replace('{n}', String(results.length))} ({seconds.toLocaleString(language, { maximumFractionDigits: 3 })} s)
        </div>
        </>
      }
    />
  );
}
