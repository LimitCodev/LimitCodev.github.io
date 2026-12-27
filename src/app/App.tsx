import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Code, Download, FlaskConical, GraduationCap, FolderKanban, Images, Mail, Moon, Search, Sun, User } from 'lucide-react';
import { Button } from './components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogTitle } from './components/ui/dialog';
import { AllProjectsView } from './components/AllProjectsView';
import { CoderAspect } from './components/CoderAspect';
import { ContactDialog } from './components/ContactDialog';
import { ImageResults } from './components/ImageResults';
import { KnowledgePanel } from './components/KnowledgePanel';
import { Logo } from './components/Logo';
import { ResultList } from './components/ResultList';
import { SearchBar } from './components/SearchBar';
import { SearchResults } from './components/SearchResults';
import { aspectItems } from '../data/aspects';
import { projects } from '../data/projects';
import { searchIndex, searchText } from '../data/searchIndex';
import { localized, translations, type Language } from '../utils/translations';
import { matches } from '../utils/search';
import { parseRoute, routeUrl, type Route, type View } from '../utils/route';
import profileImage from 'figma:asset/c1f52a07183fdaaac638e216ecaf6b93647b3084.png';

declare const __BUILD_DATE__: string; // la define vite.config.ts

// Cada idioma con su propio nombre (endónimo): así lo reconoce quien lo habla, esté la web en el idioma que esté.
const languages: { code: Language; name: string }[] = [
  { code: 'de', name: 'Deutsch' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
];

// Cada idioma tiene su PDF en public/cv/ (los genera cv/compilar.sh).
const cvFiles: Record<Language, string> = {
  es: 'Espanol', en: 'English', de: 'Aleman', fr: 'Frances', hi: 'Hindu', it: 'Italiano', pt: 'Portugues',
};

const intro = localized(
  'Desarrollador de software: backend, datos e IA. Estudio Ingeniería de Sistemas en la Universidad Nacional del Callao, Perú.',
  'Software developer: backend, data and AI. I study Systems Engineering at Universidad Nacional del Callao, Peru.',
);
const skip = localized('Saltar al contenido', 'Skip to content');
// Nombres propios: iguales en todos los idiomas.
const featured = [['lsinstalled', 'lsinstalled'], ['proofstep', 'ProofStep'], ['lukia', 'LukIA'], ['bluetalk', 'BlueTalk'], ['detective-del-peru', 'Detective del Perú']];

const sections: { view: View; label: string; icon: typeof User; color: string }[] = [
  { view: 'allProjects', label: 'tabProjects', icon: FolderKanban, color: '#ea4335' },
  { view: 'images', label: 'tabImages', icon: Images, color: '#fbbc04' },
  { view: 'personal', label: 'personal', icon: User, color: '#4285f4' },
  { view: 'coder', label: 'coder', icon: Code, color: '#34a853' },
  { view: 'cientifico', label: 'scientific', icon: FlaskConical, color: '#4285f4' },
  { view: 'academico', label: 'academic', icon: GraduationCap, color: '#ea4335' },
];

// localStorage puede estar bloqueado (modo privado): la web debe funcionar igual, solo que sin recordar.
const recall = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const remember = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* sin memoria */ } };

const hlParam = () => new URLSearchParams(location.search).get('hl');
const initialLanguage = (): Language =>
  [hlParam(), recall('hl'), ...navigator.languages.map((l) => l.slice(0, 2))].find((l): l is Language => !!l && Object.hasOwn(translations, l)) ?? 'en';

// Anima el cambio de vista donde el navegador puede; si no, cambia sin más.
function withTransition(update: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { update(); return undefined; }
  return document.startViewTransition(() => flushSync(update));
}

export default function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark')); // lo decide index.html antes de pintar
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [route, setRoute] = useState<Route>(() => parseRoute(location.search));
  const [text, setText] = useState(route.q);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const main = useRef<HTMLElement>(null);
  const firstHome = useRef(route.view === 'home'); // la entrada del logo se ve una sola vez

  const t = (key: string) => translations[language][key as keyof typeof translations.es] || key;
  const { view, q } = route;

  const show = (next: Route) => { setRoute(next); setText(next.q); };
  const go = (nextView: View, nextQ = '') => {
    const next = { view: nextView, q: nextQ };
    const url = routeUrl(next, hlParam());
    if (url !== location.pathname + location.search) history.pushState(null, '', url);
    firstHome.current = false;
    withTransition(() => show(next));
    main.current?.focus({ preventScroll: true }); // el botón pulsado puede haber desaparecido: sin esto el foco vuelve al inicio
    window.scrollTo(0, 0);
  };
  const search = (query: string) => go(view === 'images' || view === 'allProjects' ? view : 'search', query);

  useEffect(() => {
    const back = () => { firstHome.current = false; show(parseRoute(location.search)); };
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  // El idioma visible cambia en el cliente: <html lang> debe seguirlo (lectores de pantalla y traductores).
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  useLayoutEffect(() => { document.documentElement.classList.toggle('dark', isDark); }, [isDark]);
  useEffect(() => {
    const section = sections.find((s) => s.view === view);
    const name = [q, section && t(section.label)].filter(Boolean).join(' - ');
    document.title = name ? `${name} - Joosue` : `Alex Ynocencio (LimitCodev) | ${language === 'es' ? 'Portafolio' : 'Portfolio'}`;
  }, [view, q, language]);

  const chooseLanguage = (code: Language) => {
    setLanguage(code);
    remember('hl', code);
    history.replaceState(null, '', routeUrl(route, code));
  };

  const toggleTheme = (e: React.MouseEvent) => {
    const root = document.documentElement;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    root.style.setProperty('--x', `${left + width / 2}px`);
    root.style.setProperty('--y', `${top + height / 2}px`);
    root.classList.add('cambio-tema');
    remember('theme', isDark ? 'light' : 'dark');
    const done = () => root.classList.remove('cambio-tema');
    const transition = withTransition(() => setIsDark(!isDark));
    if (transition) transition.finished.finally(done); else done();
  };

  // Con texto abre el primer resultado; sin texto, un proyecto al azar.
  const lucky = () => {
    const ready = projects.filter((p) => !p.description.es.startsWith('🚧'));
    if (!text.trim()) {
      const project = ready[Math.floor(Math.random() * ready.length)];
      location.href = `${language === 'es' ? '/proyectos/' : '/en/projects/'}${project.id}/`;
      return;
    }
    const first = searchIndex.find((item) => (item.demo || item.href) && matches(text, searchText(item, language)));
    if (first) location.href = (first.demo ?? first.href)!; else go('search', text.trim());
  };

  const link = isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]';
  const muted = isDark ? 'text-[#9aa0a6]' : 'text-gray-600';
  const hover = isDark ? 'hover:bg-white/10' : 'hover:bg-black/5';
  const outline = isDark ? 'dark:bg-transparent dark:border-[#5f6368] text-[#8ab4f8] dark:hover:bg-[#303134] hover:text-[#8ab4f8]' : 'border-gray-300';
  const googleButton = `h-9 px-4 text-sm rounded-md border border-transparent ${isDark ? 'bg-[#303134] text-[#e8eaed] hover:border-[#5f6368]' : 'bg-[#f8f9fa] text-[#3c4043] hover:border-gray-300 hover:shadow-sm'}`;

  const cvButton = (
    <Button asChild variant="outline" className={`text-xs md:text-sm px-3 md:px-4 ${outline}`}>
      <a href={`/cv/CV_${cvFiles[language]}.pdf`} download={`CV_Alex_Ynocencio_${language.toUpperCase()}.pdf`} title={t('cvNote').replace(/^\*/, '')} aria-label={`${t('downloadCV')} (${language.toUpperCase()})`}>
        <Download aria-hidden="true" className="hidden sm:block" />
        <span className="hidden sm:inline">{t('downloadCV')}</span>
        <span className="sm:hidden">CV</span>
        <span className="opacity-80">{language.toUpperCase()}</span>
      </a>
    </Button>
  );
  const openContact = () => { setIsProfileOpen(false); setIsContactOpen(true); };
  const panel = (
    <KnowledgePanel
      isDark={isDark}
      language={language}
      t={t}
      actions={<>{cvButton}<Button variant="outline" className={outline} onClick={openContact}><Mail aria-hidden="true" />{t('contact')}</Button></>}
    />
  );
  const searchBar = (large: boolean) => (
    <SearchBar large={large} value={text} onChange={setText} onSearch={search} onImages={() => go('images', q)} isDark={isDark} language={language} t={t} />
  );
  const common = { isDark, language, t };

  return (
    <div className={`min-h-dvh flex flex-col ${isDark ? 'bg-[#202124]' : 'bg-white'}`}>
      <a href="#contenido" onClick={(e) => { e.preventDefault(); main.current?.focus(); }} className={`sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:px-4 focus:py-2 focus:rounded-md focus:shadow-md ${isDark ? 'focus:bg-[#303134] text-white' : 'focus:bg-white text-black'}`}>{skip[language]}</a>
      <header className="flex flex-wrap lg:flex-nowrap items-center justify-between px-4 sm:px-6 py-4 gap-x-4 gap-y-3">
        {/* En celular y tableta el contenedor «desaparece» (contents): logo y botones van arriba y el buscador baja a su propia fila */}
        <div className="contents lg:flex items-center gap-6 flex-1 min-w-0">
          {view !== 'home' && (
            <>
              <button type="button" onClick={() => go('home')} aria-label="Joosue" className="flex-shrink-0">
                <Logo className="text-3xl" />
              </button>
              <div className="flex-1 min-w-0 max-w-2xl order-last basis-full lg:order-none lg:basis-auto">{searchBar(false)}</div>
            </>
          )}
        </div>

        <div className="ml-auto flex items-center gap-1 md:gap-2 flex-shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label={`${t('language')}: ${language.toUpperCase()}`} className={`h-9 px-2 rounded-md text-xs md:text-sm flex items-center gap-2 ${hover} ${isDark ? 'text-white' : 'text-black'}`}>
                <span className="hidden md:inline">{t('language')}</span>
                <span className={muted}>{language.toUpperCase()}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={isDark ? 'bg-[#303134] border-[#5f6368] text-white' : ''}>
              {languages.map(({ code, name }) => (
                <DropdownMenuItem
                  key={code}
                  lang={code}
                  onClick={() => chooseLanguage(code)}
                  aria-current={language === code}
                  className={language === code ? `font-semibold ${link}` : ''}
                >
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <button type="button" onClick={openContact} aria-label={t('contact')} title={t('contact')} className={`h-9 px-2 rounded-md text-xs md:text-sm ${hover} ${isDark ? 'text-white' : 'text-black'}`}>
            <span className="hidden md:inline">{t('contact')}</span>
            <Mail aria-hidden="true" className="w-4 h-4 md:hidden" />
          </button>

          <button type="button" onClick={toggleTheme} aria-label={t(isDark ? 'lightMode' : 'darkMode')} className={`p-2 rounded-full ${hover} ${isDark ? 'text-white' : 'text-black'}`}>
            {isDark ? <Sun className="w-4 h-4 md:w-5 md:h-5" /> : <Moon className="w-4 h-4 md:w-5 md:h-5" />}
          </button>

          {cvButton}

          <button type="button" onClick={() => setIsProfileOpen(true)} aria-label={t('openProfile')} title={t('openProfile')} className="ml-1 rounded-full hover:opacity-80">
            <img src={profileImage} alt="" className="w-8 h-8 rounded-full object-cover" />
          </button>
        </div>
      </header>

      {/* Pestañas de resultados */}
      {view !== 'home' && (
        <nav className={`border-b overflow-x-auto [scrollbar-width:none] ${isDark ? 'border-[#3c4043]' : 'border-gray-200'}`}>
          <div className="max-w-4xl lg:max-w-6xl mx-auto px-2 sm:px-6 flex">
            {[...(q ? [{ view: 'search' as View, label: 'tabAll', icon: Search }] : []), ...sections].map(({ view: v, label, icon: Icon }) => (
              <a
                key={v}
                href={routeUrl({ view: v, q: ['search', 'images', 'allProjects'].includes(v) ? q : '' }, hlParam())}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey) return; // abrir en otra pestaña
                  e.preventDefault();
                  go(v, ['search', 'images', 'allProjects'].includes(v) ? q : '');
                }}
                aria-current={v === view ? 'page' : undefined}
                ref={v === view ? (tab) => tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' }) : undefined}
                className={`flex items-center gap-1.5 px-3 py-2.5 text-sm whitespace-nowrap border-b-[3px] ${
                  v === view
                    ? isDark ? 'border-[#8ab4f8] text-[#8ab4f8]' : 'border-[#1a73e8] text-[#1a73e8]'
                    : `border-transparent ${muted} ${isDark ? 'hover:text-white' : 'hover:text-black'}`
                }`}
              >
                <Icon aria-hidden="true" className="w-4 h-4" />
                {t(label)}
              </a>
            ))}
          </div>
        </nav>
      )}

      <main id="contenido" ref={main} tabIndex={-1} className="flex-1 flex flex-col outline-none">
        {view !== 'home' && <h1 className="sr-only">{[q, t(sections.find((s) => s.view === view)?.label ?? 'tabAll')].filter(Boolean).join(' - ')}</h1>}
        {view === 'home' && (
          <div className="flex-1 flex flex-col items-center justify-center px-4 pb-16">
            <h1 className="mb-7 text-center">
              <Logo className="text-7xl md:text-8xl" animate={firstHome.current} />
              <span className={`block mt-3 text-base ${muted}`}>Alex Josue Ynocencio Callirgos</span>
            </h1>
            <p className={`-mt-4 mb-7 max-w-xl text-center text-sm leading-relaxed text-balance ${muted}`}>{intro[language]}</p>

            <div className="w-full max-w-xl">{searchBar(true)}</div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className={googleButton} onClick={() => (text.trim() ? search(text.trim()) : go('allProjects'))}>{t('searchJoosue')}</button>
              <button type="button" className={googleButton} onClick={lucky}>{t('lucky')}</button>
            </div>

            {/* Donde Google pone «Ofrecido por Google en:», aquí van los proyectos */}
            <p className={`mt-7 text-sm leading-loose text-center ${muted}`}>
              {t('tabProjects')}:{' '}
              {featured.map(([id, name]) => (
                <a key={id} href={`${language === 'es' ? '/proyectos/' : '/en/projects/'}${id}/`} className={`inline-block mx-1.5 hover:underline ${link}`}>{name}</a>
              ))}
            </p>

            {/* Accesos directos, como en la pestaña nueva de Chrome */}
            <nav aria-label={t('aspects')} className="mt-9 grid grid-cols-3 sm:grid-cols-6 gap-1">
              {sections.map(({ view: v, label, icon: Icon, color }) => (
                <a
                  key={v}
                  href={routeUrl({ view: v, q: '' }, hlParam())}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                    e.preventDefault();
                    go(v);
                  }}
                  className={`w-24 py-3 rounded-lg flex flex-col items-center gap-2 text-xs ${hover} ${isDark ? 'text-[#e8eaed]' : 'text-[#3c4043]'}`}
                >
                  <span className={`w-12 h-12 rounded-full flex items-center justify-center ${isDark ? 'bg-[#303134]' : 'bg-[#f1f3f4]'}`}>
                    <Icon aria-hidden="true" className="w-5 h-5" style={{ color }} />
                  </span>
                  {t(label)}
                </a>
              ))}
            </nav>
          </div>
        )}

        {view === 'search' && <SearchResults {...common} query={q} panel={panel} onOpenAspect={(aspect) => go(aspect)} onSearch={search} />}
        {view === 'images' && <ImageResults {...common} query={q} onSearch={search} />}
        {view === 'allProjects' && <AllProjectsView {...common} query={q} onSearch={search} />}
        {view === 'coder' && <CoderAspect {...common} panel={panel} />}
        {(view === 'personal' || view === 'cientifico' || view === 'academico') && (
          <ResultList key={view} {...common} items={aspectItems[view]} panel={panel} header={view === 'personal' && <div className="mb-8 lg:hidden">{panel}</div>} />
        )}
      </main>

      <footer className={`text-sm ${isDark ? 'bg-[#171717] text-[#9aa0a6]' : 'bg-[#f2f2f2] text-[#5f6368]'}`}>
        <div className={`px-6 py-3 border-b ${isDark ? 'border-[#3c4043]' : 'border-gray-300'}`}>Lima, {t('country')}</div>
        <div className="px-6 py-3 flex flex-wrap justify-between gap-x-8 gap-y-2">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={language === 'es' ? '/proyectos/' : '/en/projects/'} className="hover:underline">{t('projectsTitle')}</a>
            <a href="https://github.com/LimitCodev" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
            <a href="https://www.linkedin.com/in/alex-ynocencio" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
            <a href="https://orcid.org/0009-0002-6066-2535" target="_blank" rel="noopener noreferrer" className="hover:underline">ORCID</a>
          </div>
          <span>{t('lastUpdated')}: {new Date(`${__BUILD_DATE__}T12:00:00`).toLocaleDateString(language)}</span>
        </div>
      </footer>

      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} isDark={isDark} t={t} />

      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent aria-describedby={undefined} className={`max-w-md max-h-[90dvh] overflow-y-auto ${isDark ? 'bg-[#303134] text-white border-[#5f6368]' : ''}`}>
          <DialogTitle className="sr-only">Alex Ynocencio</DialogTitle>
          <div className="mt-4">{panel}</div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
