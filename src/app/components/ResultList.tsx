import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Language } from '../../utils/translations';
import type { AspectId, ResultItem } from '../../data/aspects';
import { urlLabel } from '../../data/aspects';
import { dateKey, displayYear } from '../../utils/search';
import { ResultPreview } from './ResultPreview';
import { SortSelector } from './SortSelector';

interface ResultListProps {
  items: ResultItem[];
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
  sortable?: boolean;
  header?: React.ReactNode;
  panel?: React.ReactNode; // lo que se ve a la derecha hasta que se señala un resultado
  children?: React.ReactNode; // contenido extra bajo la lista (p. ej. plataformas en Coder)
  onOpenAspect?: (aspect: AspectId) => void;
}

// Resultados «estilo buscador» con vista previa, como las Instant Previews de Google:
// en escritorio, al pasar el mouse o enfocar un resultado sale su vista previa a la derecha;
// en celular, la lupa junto al título la abre debajo del resultado.
export function ResultList({ items, isDark, language, t, sortable = true, header, panel, children, onOpenAspect }: ResultListProps) {
  const [sortBy, setSortBy] = useState<'date' | 'relevance'>('relevance');
  const [active, setActive] = useState<ResultItem | null>(null);
  const [openOnMobile, setOpenOnMobile] = useState<ResultItem | null>(null);

  // «Relevancia» = el orden curado de los datos. «Fecha» = más reciente primero (sort es estable).
  const list = sortBy === 'date' ? [...items].sort((a, b) => dateKey(b.year) - dateKey(a.year)) : items;
  const muted = isDark ? 'text-[#bdc1c6]' : 'text-gray-700';
  const linkColor = isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]';

  return (
    <div className={`max-w-4xl lg:max-w-6xl mx-auto px-4 sm:px-8 py-8 ${isDark ? 'text-white' : 'text-black'}`}>
      <div className="lg:grid lg:grid-cols-[minmax(0,42rem)_22rem] lg:gap-12">
        <div>
          {header}
          {sortable && <SortSelector isDark={isDark} sortBy={sortBy} onSortChange={setSortBy} t={t} />}

          <div className="space-y-8">
            {list.map((item) => {
              const title = item.title[language];
              const internal = !item.href && item.aspect && onOpenAspect;
              const titleClass = `text-xl block mb-2 ${linkColor}`;
              return (
                <div
                  key={`${title}|${urlLabel(item.url, language)}`}
                  className="mb-8"
                  onMouseEnter={() => setActive(item)}
                  onFocusCapture={() => setActive(item)}
                >
                  <div className={`text-sm mb-1 break-all ${muted}`}>{urlLabel(item.url, language)}</div>

                  <div className="flex items-start gap-2">
                    <h2>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${titleClass} hover:underline`}>
                          {title}
                        </a>
                      ) : internal ? (
                        <button type="button" onClick={() => onOpenAspect!(item.aspect!)} className={`${titleClass} text-left hover:underline`}>
                          {title}
                        </button>
                      ) : (
                        <span className={titleClass}>{title}</span>
                      )}
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setActive(item);
                        setOpenOnMobile(openOnMobile === item ? null : item);
                      }}
                      aria-label={`${t('preview')}: ${title}`}
                      aria-expanded={openOnMobile === item}
                      className={`mt-1 p-1 rounded-full flex-shrink-0 ${isDark ? 'text-[#9aa0a6] hover:bg-[#303134]' : 'text-gray-500 hover:bg-gray-100'}`}
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  </div>

                  {item.year && (
                    <div className={`text-sm mb-1 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
                      {displayYear(item.year, language)}
                    </div>
                  )}
                  <p className={`text-sm ${muted}`}>{item.description[language]}</p>

                  {openOnMobile === item && (
                    <div className="mt-4 lg:hidden">
                      <ResultPreview item={item} isDark={isDark} language={language} t={t} onOpenAspect={onOpenAspect} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {children}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-6">
            {active ? (
              <ResultPreview item={active} isDark={isDark} language={language} t={t} onOpenAspect={onOpenAspect} />
            ) : (
              <>
                {panel}
                <p className={`text-sm mt-4 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-500'}`}>{t('previewHint')}</p>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
