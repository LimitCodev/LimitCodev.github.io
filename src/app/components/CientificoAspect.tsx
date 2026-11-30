import type { Language } from '../../utils/translations';
import { cientificoItems } from '../../data/aspects';
import { ResultList } from './ResultList';

interface CientificoAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function CientificoAspect({ isDark, language, t }: CientificoAspectProps) {
  return <ResultList items={cientificoItems} isDark={isDark} language={language} t={t} />;
}
