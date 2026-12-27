import { useEffect, useRef, useState } from 'react';
import { Camera, Mic, Search, X } from 'lucide-react';
import type { Language } from '../../utils/translations';
import { useSearchHistory } from '../../hooks/useSearchHistory';
import { SearchDropdown, buildEntries, useSuggestionKeys } from './SearchDropdown';

interface SearchBarProps {
  large?: boolean;
  value: string;
  onChange: (text: string) => void;
  onSearch: (text: string) => void;
  onImages: () => void;
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

const speechLang: Record<Language, string> = {
  es: 'es-PE', en: 'en-US', de: 'de-DE', fr: 'fr-FR', hi: 'hi-IN', it: 'it-IT', pt: 'pt-BR',
};
const SpeechRecognitionApi = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export function SearchBar({ large = false, value, onChange, onSearch, onImages, isDark, language, t }: SearchBarProps) {
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceFailed, setVoiceFailed] = useState(false);
  const { history, addToHistory, removeFromHistory } = useSearchHistory();

  const search = (text: string) => {
    if (!text.trim()) return;
    addToHistory(text.trim());
    onChange(text.trim());
    setOpen(false);
    input.current?.blur();
    onSearch(text.trim());
  };
  const entries = buildEntries(value, history, language);
  const keys = useSuggestionKeys(entries, search, () => setOpen(false));

  useEffect(() => {
    const outside = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    // «/» lleva a la caja, como en Google.
    const slash = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('input, textarea, [role=dialog]')) return;
      e.preventDefault();
      input.current?.focus();
    };
    document.addEventListener('mousedown', outside);
    document.addEventListener('keydown', slash);
    return () => {
      document.removeEventListener('mousedown', outside);
      document.removeEventListener('keydown', slash);
    };
  }, []);

  const listen = () => {
    if (listening) return;
    if (!SpeechRecognitionApi) return setVoiceFailed(true);
    const recognition = new SpeechRecognitionApi();
    recognition.lang = speechLang[language];
    recognition.onresult = (event: any) => search(event.results[0][0].transcript);
    recognition.onend = () => setListening(false);
    // Brave trae la API pero sin servicio detrás: avisar en vez de no hacer nada.
    recognition.onerror = (event: any) => { if (!['no-speech', 'aborted'].includes(event.error)) setVoiceFailed(true); };
    setVoiceFailed(false);
    setListening(true);
    recognition.start();
  };

  const size = large ? 'w-5 h-5' : 'w-4 h-4';
  const muted = isDark ? 'text-[#9aa0a6]' : 'text-gray-500';
  const iconButton = `p-1.5 rounded-full flex-shrink-0 ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`;

  return (
    <div className="relative w-full" ref={box}>
      <form role="search" onSubmit={(e) => { e.preventDefault(); search(value); }} className="vt-caja">
        <div
          className={`flex items-center gap-2 rounded-full border transition-shadow hover:shadow-md focus-within:shadow-md ${large ? 'px-4 py-2.5' : 'px-3 py-1.5'} ${
            isDark ? 'bg-[#303134] border-[#5f6368]' : 'bg-white border-gray-300'
          }`}
        >
          <Search aria-hidden="true" className={`${size} flex-shrink-0 ${muted}`} />
          <input
            ref={input}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            value={value}
            onChange={(e) => { onChange(e.target.value); setOpen(true); keys.setActive(-1); }}
            onKeyDown={keys.onKeyDown}
            onFocus={() => setOpen(true)}
            role="combobox"
            aria-label={t('search')}
            aria-expanded={open && entries.length > 0}
            aria-controls="sugerencias"
            aria-activedescendant={open && keys.active >= 0 ? `sugerencia-${keys.active}` : undefined}
            aria-autocomplete="list"
            placeholder={t('search')}
            className={`flex-1 min-w-0 bg-transparent outline-none text-base ${large ? '' : 'sm:text-sm'} ${isDark ? 'text-white' : 'text-black'}`}
          />
          {value && (
            <button type="button" aria-label={t('clear')} title={t('clear')} className={iconButton} onClick={() => { onChange(''); input.current?.focus(); }}>
              <X className={`${size} ${muted}`} />
            </button>
          )}
          <button type="button" onClick={listen} aria-label={t('voiceSearch')} title={listening ? t('listening') : t('voiceSearch')} className={iconButton}>
            <Mic className={`${size} ${listening ? 'text-[#ea4335] animate-pulse' : 'text-[#4285f4]'}`} />
          </button>
          <button type="button" onClick={onImages} aria-label={t('cameraSearch')} title={t('cameraSearch')} className={iconButton}>
            <Camera className={`${size} text-[#ea4335]`} />
          </button>
        </div>
      </form>
      {open && (
        <SearchDropdown
          entries={entries}
          query={value}
          active={keys.active}
          isDark={isDark}
          t={t}
          onPick={search}
          onRemove={(e, text) => { e.stopPropagation(); removeFromHistory(text); }}
          onHover={keys.setActive}
        />
      )}
      <p role="status" className={`text-sm text-center ${voiceFailed || listening ? 'mt-2' : ''} ${muted}`}>
        {listening ? t('listening') : voiceFailed ? t('voiceError') : ''}
      </p>
    </div>
  );
}
