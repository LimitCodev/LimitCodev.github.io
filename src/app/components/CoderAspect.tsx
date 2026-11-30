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
      description: localized("Python, TypeScript, JavaScript, Rust, SQL, Dart, PHP, C++, Kotlin, R.", "Python, TypeScript, JavaScript, Rust, SQL, Dart, PHP, C++, Kotlin, R."),
    },
    {
      title: localized("Backend", "Backend"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("FastAPI, Flask, Axum (Rust), Node.js (Express), Next.js, CodeIgniter 4, REST, SSE, WebSockets.", "FastAPI, Flask, Axum (Rust), Node.js (Express), Next.js, CodeIgniter 4, REST, SSE, WebSockets."),
    },
    {
      title: localized("Frontend y Móvil", "Frontend and Mobile"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("React, Vite, Tailwind CSS, Three.js, Flutter, React Native (Expo), Electron.", "React, Vite, Tailwind CSS, Three.js, Flutter, React Native (Expo), Electron."),
    },
    {
      title: localized("Datos e Inteligencia Artificial", "Data and Artificial Intelligence"),
      url: "github.com/LimitCodev/VigiaCallao",
      description: localized("PostgreSQL (pgvector), MySQL, TiDB, pandas, LightGBM, YOLO, LLM, RAG, Power BI.", "PostgreSQL (pgvector), MySQL, TiDB, pandas, LightGBM, YOLO, LLM, RAG, Power BI."),
    },
    {
      title: localized("Nube y DevOps", "Cloud and DevOps"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("AWS (Lambda, ECS, S3, Bedrock), Terraform, GitHub Actions, Podman, Docker, Vercel, Azure, GCP.", "AWS (Lambda, ECS, S3, Bedrock), Terraform, GitHub Actions, Podman, Docker, Vercel, Azure, GCP."),
    },
    {
      title: localized("Calidad y Entorno", "Quality and Tooling"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("pytest, Vitest, Playwright, Arch Linux, Neovim, lazygit, Bruno, Claude Code, herdr.", "pytest, Vitest, Playwright, Arch Linux, Neovim, lazygit, Bruno, Claude Code, herdr."),
    },
    {
      title: localized("IoT y Sistemas Embebidos", "IoT and Embedded Systems"),
      url: localized("Habilidades técnicas", "Technical skills")[language],
      description: localized("ESP32, MicroPython, Arduino IDE, Arduino CLI.", "ESP32, MicroPython, Arduino IDE, Arduino CLI."),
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