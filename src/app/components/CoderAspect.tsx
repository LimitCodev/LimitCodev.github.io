import type { Language } from '../../utils/translations';
import { coderItems } from '../../data/aspects';
import { platforms } from '../../data/platforms';
import { PlatformCard } from './PlatformCard';
import { ResultList } from './ResultList';

interface CoderAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
  panel: React.ReactNode;
}

export function CoderAspect({ isDark, language, t, panel }: CoderAspectProps) {
  return (
    <ResultList items={coderItems} isDark={isDark} language={language} t={t} panel={panel}>
      {/* Coding Platforms Section */}
      <div className="mt-12">
        <h2 className={`text-2xl mb-2 break-words hyphens-auto ${isDark ? 'text-white' : 'text-black'}`}>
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
