import { useState } from 'react';
import { Language, localized } from '../../utils/translations';
import { SortSelector } from './SortSelector';
import { PlatformCard } from './PlatformCard';
import { platforms } from '../../data/platforms';

interface CoderAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function CoderAspect({ isDark, language, t }: CoderAspectProps) {
  const [sortBy, setSortBy] = useState<'date' | 'relevance'>('date');
  
  const searchResults = [
    {
      title: localized("Lenguajes de Programación", "Programming Languages"),
      url: "github.com/LimitCodev",
      description: localized("Python, SQL, C++, TypeScript, JavaScript, Kotlin, R, Dart, PHP.", "Python, SQL, C++, TypeScript, JavaScript, Kotlin, R, Dart, PHP."),
    },
    {
      title: localized("Desarrollo Web y Apps", "Web and App Development"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("HTML, CSS, Tailwind, React, Flutter, Electron, Flask, FastAPI, Flet.", "HTML, CSS, Tailwind, React, Flutter, Electron, Flask, FastAPI, Flet."),
    },
    {
      title: localized("Inteligencia Artificial y Visión Computacional", "Artificial Intelligence and Computer Vision"),
      url: "github.com/LimitCodev/VigiaCallao",
      description: localized("YOLO26, BoT-SORT.", "YOLO26, BoT-SORT."),
    },
    {
      title: localized("IoT y Sistemas Embebidos", "IoT and Embedded Systems"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("ESP32, MicroPython, Arduino IDE, Arduino CLI.", "ESP32, MicroPython, Arduino IDE, Arduino CLI."),
    },
    {
      title: localized("Nube, Contenedores y Seguridad", "Cloud, Containers and Security"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("Azure, Google Cloud Platform, Docker, Kubernetes, AppArmor, UFW.", "Azure, Google Cloud Platform, Docker, Kubernetes, AppArmor, UFW."),
    },
    {
      title: localized("Bases de Datos y Análisis de Datos", "Databases and Data Analysis"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("SQL Server, PostgreSQL, MySQL, MariaDB, Power BI, Tableau, Power Query, Power Pivot, Excel, BigQuery.", "SQL Server, PostgreSQL, MySQL, MariaDB, Power BI, Tableau, Power Query, Power Pivot, Excel, BigQuery."),
    },
    {
      title: localized("Herramientas y Sistemas Operativos", "Tools and Operating Systems"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("Git, GitHub CLI, Neovim, VS Code, DBeaver, Wireshark, tmux, Arch Linux, Windows.", "Git, GitHub CLI, Neovim, VS Code, DBeaver, Wireshark, tmux, Arch Linux, Windows."),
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
            <div className={`text-xl ${isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]'} hover:underline cursor-pointer block mb-2`}>
              {result.title[language]}
            </div>
            
            {/* Description */}
            <p className={`text-sm ${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'}`}>
              {result.description[language]}
            </p>
          </div>
        ))}
      </div>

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
    </div>
  );
}