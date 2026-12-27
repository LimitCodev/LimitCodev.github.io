import type { Language } from '../../utils/translations';
import { projects } from '../../data/projects';
import { searchText } from '../../data/searchIndex';
import { githubImage, hostOf, matches } from '../../utils/search';
import { NoResults } from './NoResults';
import { Shot } from './Shot';

interface ImageResultsProps {
  query: string;
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
  onSearch: (text: string) => void;
}

// Los proyectos como en Google Imágenes; cada captura abre la página del proyecto.
export function ImageResults({ query, isDark, language, t, onSearch }: ImageResultsProps) {
  const base = language === 'es' ? '/proyectos/' : '/en/projects/';
  const list = projects.filter((p) =>
    !p.description.es.startsWith('🚧') && matches(query, searchText({ ...p, url: p.link }, language)));
  if (!list.length) return <NoResults query={query} isDark={isDark} t={t} onSearch={onSearch} />;
  return (
    <ul className="max-w-4xl lg:max-w-6xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-7">
      {list.map((p) => (
        <li key={p.id}>
          <a href={`${base}${p.id}/`} className="group block">
            <div className={`rounded-xl overflow-hidden aspect-[3/2] ${isDark ? 'bg-[#303134]' : 'bg-gray-100'}`}>
              <Shot src={p.image ?? githubImage(p.link)} className="w-full h-full object-cover object-left-top" />
            </div>
            <div className={`mt-2 flex items-center gap-1.5 text-xs ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
              {p.brand && <img src={p.brand.logo} alt="" className="w-5 h-5 p-0.5 rounded-full" style={{ backgroundColor: p.brand.tile }} />}
              <span className="truncate">{hostOf(p.demo ?? p.link)}</span>
            </div>
            <div className={`text-sm mt-0.5 group-hover:underline ${isDark ? 'text-[#e8eaed]' : 'text-black'}`}>{p.title[language]}</div>
          </a>
        </li>
      ))}
    </ul>
  );
}
