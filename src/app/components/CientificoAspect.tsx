import { useState } from 'react';
import { Language, localized } from '../../utils/translations';
import { SortSelector } from './SortSelector';

interface CientificoAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function CientificoAspect({ isDark, language, t }: CientificoAspectProps) {
  const [sortBy, setSortBy] = useState<'date' | 'relevance'>('date');
  
  const searchResults = [
    {
      title: localized("VigiaCallao - Visión por computadora en tiempo real", "VigiaCallao - Real-time computer vision"),
      url: "github.com/LimitCodev/VigiaCallao",
      year: "2026",
      description: localized("Detección con YOLO26n, seguimiento con BoT-SORT y monitor de permanencia en zonas restringidas del Puerto del Callao.", "YOLO26n detection, BoT-SORT tracking and dwell monitoring in restricted zones of the Port of Callao."),
    },
    {
      title: localized("Chica del Clima - Datos de calidad del aire de la NASA", "Chica del Clima - NASA air-quality data"),
      url: "github.com/LimitCodev/2025_NASA_Space_Apps_Challenge",
      year: "2025",
      description: localized("Integración y normalización de NASA TEMPO, OpenAQ y Open-Meteo para estimar el riesgo de poblaciones vulnerables por zona.", "Integration and normalisation of NASA TEMPO, OpenAQ and Open-Meteo to estimate the risk of vulnerable groups by zone."),
    },
    {
      title: localized("Sistema de Monitoreo Sísmico con ESP32", "ESP32 Seismic Monitoring System"),
      url: localized("En mantenimiento", "Under maintenance")[language],
      description: localized("🚧 En mantenimiento: pronto agregaré los detalles de este proyecto.", "🚧 Under maintenance: project details coming soon."),
    },
    {
      title: localized("Proyectos en GitHub", "Projects on GitHub"),
      url: "github.com/LimitCodev",
      description: localized("Repositorios públicos de analítica de video, apps móviles, dashboards de datos y aplicaciones web.", "Public repositories on video analytics, mobile apps, data dashboards and web applications."),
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
              {result.year && (
                <span className={`ml-2 text-sm ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
                  [{result.year}]
                </span>
              )}
            </div>
            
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