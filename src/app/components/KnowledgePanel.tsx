import type { ReactNode } from 'react';
import { localized, type Language } from '../../utils/translations';
import profileImage from '@/assets/perfil.png';

const about = localized(
  'Estudiante de Ingeniería de Sistemas y desarrollador de software: backend, datos e IA. CTO de BlueTalk, una app de comunicación para niñas y niños con autismo.',
  'Systems Engineering student and software developer: backend, data and AI. CTO of BlueTalk, a communication app for autistic children.',
);
const awards = localized(
  'Finalista de Data League, Jump Chile y Reto Callao Tech; 1.er lugar en Lima y Global Nominee de NASA Space Apps (2026)',
  'Finalist at Data League, Jump Chile and Reto Callao Tech; 1st place in Lima and Global Nominee at NASA Space Apps (2026)',
);
const profiles = [
  ['GitHub', 'https://github.com/LimitCodev'],
  ['LinkedIn', 'https://www.linkedin.com/in/alex-ynocencio'],
  ['ORCID', 'https://orcid.org/0009-0002-6066-2535'],
  ['HackerRank', 'https://www.hackerrank.com/profile/callirgos_josue1'],
];

// La ficha que Google muestra a la derecha cuando buscas a una persona.
export function KnowledgePanel({ isDark, language, t, actions }: { isDark: boolean; language: Language; t: (key: string) => string; actions?: ReactNode }) {
  const muted = isDark ? 'text-[#bdc1c6]' : 'text-gray-700';
  const link = isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]';
  const facts = [
    [t('university'), 'Universidad Nacional del Callao'],
    [t('location'), `Lima, ${t('country')}`],
    [t('awards'), awards[language]],
    [t('skills'), 'Python, TypeScript, Rust, SQL, React, FastAPI, AWS, Terraform'],
  ];
  return (
    <div className={`rounded-2xl border p-5 text-sm ${isDark ? 'border-[#3c4043] text-white' : 'border-gray-200 text-black'}`}>
      <div className="flex items-center gap-4">
        <img src={profileImage} alt="" className="w-20 h-20 rounded-xl object-cover" />
        <div>
          <p className="text-2xl leading-tight">Alex Ynocencio</p>
          <p className={`mt-1 ${muted}`}>Software Developer</p>
        </div>
      </div>
      <p className={`mt-4 leading-relaxed ${muted}`}>{about[language]}</p>
      <dl className="mt-4 space-y-2">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt className="inline font-semibold">{name}: </dt>
            <dd className={`inline ${muted}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 font-semibold">{t('profiles')}</p>
      <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
        {profiles.map(([name, href]) => (
          <li key={name}><a href={href} target="_blank" rel="me noopener noreferrer" className={`hover:underline ${link}`}>{name}</a></li>
        ))}
      </ul>
      {actions && <div className="mt-5 flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
