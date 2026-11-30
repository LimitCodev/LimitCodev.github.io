import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { Language } from '../../utils/translations';
import type { AspectId, ResultItem } from '../../data/aspects';
import { urlLabel } from '../../data/aspects';
import { displayYear, githubImage, hostOf } from '../../utils/search';

interface ResultPreviewProps {
  item: ResultItem;
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
  onOpenAspect?: (aspect: AspectId) => void;
}

const aspectKey: Record<AspectId, string> = {
  personal: 'personal', coder: 'coder', cientifico: 'scientific', academico: 'academic',
};

// Vista previa con forma de ventana de navegador antiguo: barra con la URL y la «página» debajo.
export function ResultPreview({ item, isDark, language, t, onOpenAspect }: ResultPreviewProps) {
  const image = item.image ?? githubImage(item.href);
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [image]);

  const button = `inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded border ${
    isDark ? 'border-[#5f6368] text-[#8ab4f8] hover:bg-[#3c4043]' : 'border-gray-300 text-[#1a0dab] hover:bg-gray-50'
  }`;
  const repoLabel = item.href?.includes('github.com/') ? t('viewRepo') : t('openLink');

  return (
    <div
      className={`rounded-lg border overflow-hidden ${
        isDark ? 'bg-[#303134] border-[#5f6368]' : 'bg-white border-gray-300 shadow-md'
      }`}
    >
      <div className={`flex items-center gap-2 px-3 py-2 border-b ${isDark ? 'bg-[#202124] border-[#5f6368]' : 'bg-gray-100 border-gray-200'}`}>
        <span className="flex gap-1" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ea4335]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#fbbc05]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#34a853]" />
        </span>
        <span className={`flex-1 truncate text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-[#303134] text-[#bdc1c6]' : 'bg-white text-gray-600'}`}>
          {item.href ? hostOf(item.href) : urlLabel(item.url, language)}
        </span>
      </div>

      {image && !imageFailed && (
        <img
          src={image}
          alt=""
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="w-full aspect-[2/1] object-cover"
        />
      )}

      <div className="p-4 space-y-3">
        <div>
          <div className={`text-lg leading-snug ${isDark ? 'text-white' : 'text-black'}`}>{item.title[language]}</div>
          <div className={`text-xs mt-1 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-500'}`}>
            {[item.year && displayYear(item.year, language), item.aspect && t(aspectKey[item.aspect])].filter(Boolean).join(' · ')}
          </div>
        </div>
        <p className={`text-sm ${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'}`}>{item.description[language]}</p>

        <div className="flex flex-wrap gap-2">
          {item.href && (
            <a href={item.href} target="_blank" rel="noopener noreferrer" className={button}>
              {repoLabel} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {item.demo && (
            <a href={item.demo} target="_blank" rel="noopener noreferrer" className={button}>
              {t('liveDemo')} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {!item.href && item.aspect && onOpenAspect && (
            <button type="button" onClick={() => onOpenAspect(item.aspect!)} className={button}>
              {t('openSection')}: {t(aspectKey[item.aspect])}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
