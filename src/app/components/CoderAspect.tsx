import type { Language } from '../../utils/translations';
import { coderItems } from '../../data/aspects';
import { platforms } from '../../data/platforms';
import { PlatformCard } from './PlatformCard';
import { ResultList } from './ResultList';

interface CoderAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function CoderAspect({ isDark, language, t }: CoderAspectProps) {
  return (
    <ResultList items={coderItems} isDark={isDark} language={language} t={t}>
      {/* Coding Platforms Section */}
      <div className="mt-12">
        <h2 className={`text-2xl mb-2 ${isDark ? 'text-white' : 'text-black'}`}>
          {t('codingPlatforms')}
        </h2>
        <p className={`text-sm mb-6 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
          {t('platformsSubtitle')}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platforms.map((platform) => (
            <PlatformCard
              key={platform.id}
              platform={platform}
              isDark={isDark}
              language={language}
            />
          ))}
        </div>
      </div>
    </ResultList>
  );
}
