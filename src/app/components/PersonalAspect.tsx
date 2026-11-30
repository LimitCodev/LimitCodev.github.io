import type { Language } from '../../utils/translations';
import { personalItems } from '../../data/aspects';
import { ResultList } from './ResultList';

interface PersonalAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function PersonalAspect({ isDark, language, t }: PersonalAspectProps) {
  return <ResultList items={personalItems} isDark={isDark} language={language} t={t} />;
}
