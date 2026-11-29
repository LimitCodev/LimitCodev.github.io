import { useState } from 'react';
import { Language, localized } from '../../utils/translations';
import { SortSelector } from './SortSelector';

interface PersonalAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function PersonalAspect({ isDark, language, t }: PersonalAspectProps) {
  const [sortBy, setSortBy] = useState<'date' | 'relevance'>('date');

  const searchResults = [
    {
      title: localized("Alex Ynocencio (LimitCodev) - Portafolio Personal", "Alex Ynocencio (LimitCodev) - Personal Portfolio"),
      url: "https://limitcodev.github.io/",
      description: localized("Estudiante de Ingeniería de Sistemas en la Universidad Nacional del Callao, en el Tercio Superior. Construyo pipelines de datos y sistemas de monitoreo en tiempo real.", "Systems Engineering student at Universidad Nacional del Callao, in the top third of my school. I build data pipelines and real-time monitoring systems."),
    },
    {
      title: localized("GitHub - LimitCodev", "GitHub - LimitCodev"),
      url: "https://github.com/LimitCodev",
      description: localized("Proyectos en Python, TypeScript, Dart y PHP: analítica de video, apps móviles, dashboards de datos y aplicaciones web.", "Projects in Python, TypeScript, Dart and PHP: video analytics, mobile apps, data dashboards and web applications."),
    },
    {
      title: localized("LinkedIn - Alex Ynocencio", "LinkedIn - Alex Ynocencio"),
      url: "https://www.linkedin.com/in/alex-ynocencio",
      description: localized("Mi perfil profesional, con formación, certificaciones y proyectos.", "My professional profile, with education, certifications and projects."),
    },
    {
      title: localized("CTO - BlueTalk Innovation", "CTO - BlueTalk Innovation"),
      url: "https://bluetalk-beta.vercel.app",
      description: localized("Desde septiembre de 2026. Lidero la parte técnica de una app de comunicación aumentativa para niñas y niños con autismo, en un equipo de 5. Finalista de Jump Chile 2026.", "Since September 2026. I lead the technical side of an augmentative communication app for autistic children, in a team of 5. Finalist at Jump Chile 2026."),
    },
    {
      title: localized("ORCID - Alex Josue Ynocencio Callirgos", "ORCID - Alex Josue Ynocencio Callirgos"),
      url: "https://orcid.org/0009-0002-6066-2535",
      description: localized("Mi identificador de investigador: formación, afiliaciones y, más adelante, publicaciones.", "My researcher ID: education, affiliations and, later on, publications."),
    },
    {
      title: localized("Fiscalizador Distrital (FISDIS) - JNE", "District Inspector (FISDIS) - JNE"),
      url: "https://portal.jne.gob.pe/",
      description: localized("Abril de 2026. Supervisión y control durante la jornada de elecciones generales, asegurando el cumplimiento de protocolos y normativas, y gestión de reportes digitales y documentación oficial.", "April 2026. Supervision and control during the general election day, ensuring compliance with protocols and regulations, and management of digital reports and official documentation."),
    },
    {
      title: localized("Idiomas y Habilidades de Comunicación", "Languages and Communication Skills"),
      url: "https://limitcodev.github.io/",
      description: localized("Español (Nativo), Inglés (Básico). Capacidad de comunicación técnica y colaboración en equipos multidisciplinarios.", "Spanish (Native), English (Elementary). Technical communication skills and collaboration in multidisciplinary teams."),
    },
  ];

  return (
    <div className={`max-w-4xl mx-auto px-8 py-8 ${isDark ? 'text-white' : 'text-black'}`}>
      <SortSelector isDark={isDark} sortBy={sortBy} onSortChange={setSortBy} t={t} />
      
      <div className="space-y-8">
        {searchResults.map((result, index) => (
          <div key={index} className="mb-8">
            {/* URL */}
            <div className="flex items-center gap-2 mb-1">
              <div className={`text-sm ${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'}`}>
                {result.url}
              </div>
            </div>
            
            {/* Title */}
            <a
              href={result.url}
              className={`text-xl ${isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]'} hover:underline cursor-pointer block mb-2`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {result.title[language]}
            </a>
            
            {/* Description */}
            <p className={`text-sm ${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'}`}>
              {result.description[language]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}