import type { Language } from '../../utils/translations';
import { academicoItems } from '../../data/aspects';
import { ResultList } from './ResultList';

interface AcademicoAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function AcademicoAspect({ isDark, language, t }: AcademicoAspectProps) {
  return <ResultList items={academicoItems} isDark={isDark} language={language} t={t} />;
}
