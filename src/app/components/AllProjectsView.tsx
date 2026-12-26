import { Language, localized } from '../../utils/translations';
import { projects, Project } from '../../data/projects';
import { dateKey, displayYear } from '../../utils/search';

interface AllProjectsViewProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function AllProjectsView({ isDark, language, t }: AllProjectsViewProps) {
  const getAspectLabel = (aspect: Project['aspect']) => {
    const labels = {
      personal: t('personal'),
      coder: t('coder'),
      cientifico: t('scientific'),
      academico: t('academic'),
    };
    return labels[aspect];
  };

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-8 py-12 ${isDark ? 'text-white' : 'text-black'}`}>
      <h2 className="text-3xl mb-8">{t('projectsTitle')}</h2>
      
      <div className="space-y-8">
        {[...projects].sort((a, b) => dateKey(b.year) - dateKey(a.year)).map((project) => (
          <div
            key={project.id}
            className={`${
              isDark ? 'bg-[#303134]' : 'bg-gray-50'
            } rounded-lg p-6 hover:shadow-lg transition-shadow ${project.brand ? 'border-l-4' : ''}`}
            style={project.brand && { borderColor: project.brand.accent }}
          >
            <div className="flex gap-6">
              {/* Captura del proyecto (o caja vacía si aún no hay) */}
              <div className={`hidden sm:flex flex-shrink-0 w-40 h-40 overflow-hidden ${isDark ? 'bg-[#202124]' : 'bg-gray-200'} rounded-lg items-center justify-center`}>
                {project.image ? (
                  <img src={project.image} alt="" loading="lazy" className="w-full h-full object-cover object-left-top" />
                ) : (
                  <span className={`text-4xl ${isDark ? 'text-[#9aa0a6]' : 'text-gray-400'}`}>📦</span>
                )}
              </div>
              
              {/* Project Content */}
              <div className="flex-1">
                {project.brand && (
                  <img
                    src={project.brand.logo}
                    alt=""
                    className="w-10 h-10 p-1 mb-2 rounded-lg"
                    style={{ backgroundColor: project.brand.tile }}
                  />
                )}
                <a
                  href={project.link || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-2xl ${isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]'} hover:underline cursor-pointer block mb-2`}
                >
                  {project.title[language]}
                </a>
                
                <div className={`text-sm mb-3 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
                  {displayYear(project.year, language)}
                  {project.demo && (
                    <>
                      {' · '}
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]'} hover:underline`}
                      >
                        {localized('Demo en vivo', 'Live demo')[language]}
                      </a>
                    </>
                  )}
                </div>
                
                <p className={`${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'} mb-3`}>
                  {project.description[language]}
                </p>
                
                <div className={`text-sm ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
                  <span className="font-semibold">{t('aspect')}:</span>{' '}
                  <span className={isDark ? 'text-[#8ab4f8]' : 'text-blue-600'}>
                    {getAspectLabel(project.aspect)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}