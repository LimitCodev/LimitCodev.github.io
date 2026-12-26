import { searchIndex } from '../../data/searchIndex';
import { suggest } from '../../utils/search';

const IDEAS = ['hackathon', 'Rust', 'AWS', 'NASA'];

export function NoResults({ query, isDark, t, onSearch }: { query: string; isDark: boolean; t: (key: string) => string; onSearch: (text: string) => void }) {
  const near = suggest(query, searchIndex.flatMap((item) => [item.title.es, item.title.en, item.tags ?? '']));
  const link = `hover:underline ${isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]'}`;
  return (
    <div className={`max-w-4xl lg:max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-4 ${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'}`}>
      {near && (
        <p className="text-lg">
          {t('didYouMean')}: <button type="button" onClick={() => onSearch(near)} className={`italic font-semibold ${link}`}>{near}</button>
        </p>
      )}
      <p>{t('noResults').replace('{q}', query)}</p>
      <p>
        {t('trySearch')}:{' '}
        {IDEAS.map((idea) => <button key={idea} type="button" onClick={() => onSearch(idea)} className={`mr-4 ${link}`}>{idea}</button>)}
      </p>
    </div>
  );
}
