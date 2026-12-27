import { useState } from 'react';
import { Clock, Search, X } from 'lucide-react';
import type { Language } from '../../utils/translations';
import { searchIndex, searchText } from '../../data/searchIndex';
import { matches, normalize } from '../../utils/search';

export interface Entry { text: string; fromHistory: boolean }

const MAX = 7;

// Como Google: con la caja vacía, el historial; al escribir, el historial que coincide y luego
// títulos del portafolio que contienen lo escrito (los que empiezan igual van primero).
export function buildEntries(query: string, history: string[], language: Language): Entry[] {
  const q = query.trim();
  if (!q) return history.slice(0, MAX).map((text) => ({ text, fromHistory: true }));
  const fromHistory = history.filter((h) => matches(q, h)).slice(0, 3);
  const nq = normalize(q);
  const titles = [...new Set(
    searchIndex.filter((item) => matches(q, searchText(item, language))).map((item) => item.title[language]),
  )]
    .filter((title) => !fromHistory.includes(title))
    .sort((a, b) => Number(!normalize(a).startsWith(nq)) - Number(!normalize(b).startsWith(nq)));
  return [
    ...fromHistory.map((text) => ({ text, fromHistory: true })),
    ...titles.map((text) => ({ text, fromHistory: false })),
  ].slice(0, MAX);
}

// Lo que ya se escribió va normal y el resto en negrita, como en Google.
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const at = q ? normalize(text).indexOf(normalize(q)) : -1;
  if (at < 0 || normalize(text).length !== text.length) return <b className="font-semibold">{text}</b>;
  return (
    <>
      <b className="font-semibold">{text.slice(0, at)}</b>
      {text.slice(at, at + q.length)}
      <b className="font-semibold">{text.slice(at + q.length)}</b>
    </>
  );
}

// Teclado: flechas para moverse, Enter para elegir, Escape para cerrar.
export function useSuggestionKeys(entries: Entry[], onPick: (text: string) => void, onClose: () => void) {
  const [active, setActive] = useState(-1);
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!entries.length) return;
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      // -1 = ninguna marcada (lo escrito); se da la vuelta al llegar a un extremo.
      setActive((i) => {
        const next = i + step;
        if (next >= entries.length) return -1;
        if (next < -1) return entries.length - 1;
        return next;
      });
    } else if (e.key === 'Enter' && active >= 0 && entries[active]) {
      e.preventDefault();
      onPick(entries[active].text);
      setActive(-1);
    } else if (e.key === 'Escape') {
      onClose();
      setActive(-1);
    }
  };
  return { active, setActive, onKeyDown };
}

interface SearchDropdownProps {
  entries: Entry[];
  query: string;
  active: number;
  isDark: boolean;
  t: (key: string) => string;
  onPick: (text: string) => void;
  onRemove: (e: React.MouseEvent, text: string) => void;
  onHover: (index: number) => void;
}

export function SearchDropdown({ entries, query, active, isDark, t, onPick, onRemove, onHover }: SearchDropdownProps) {
  if (!entries.length) return null;
  const icon = `w-4 h-4 flex-shrink-0 ${isDark ? 'text-[#9aa0a6]' : 'text-gray-500'}`;
  return (
    <ul
      id="sugerencias"
      role="listbox"
      className={`absolute top-full left-0 right-0 mt-1 py-1 rounded-lg shadow-lg z-50 ${
        isDark ? 'bg-[#303134] border border-[#5f6368]' : 'bg-white border border-gray-300'
      }`}
    >
      {entries.map((entry, index) => (
        <li
          key={`${entry.fromHistory}-${entry.text}`}
          id={`sugerencia-${index}`}
          role="option"
          aria-selected={index === active}
          onMouseEnter={() => onHover(index)}
          onMouseDown={(e) => e.preventDefault()} // evita que el input pierda el foco antes del clic
          onClick={() => onPick(entry.text)}
          className={`flex items-center justify-between gap-3 px-4 py-2.5 cursor-pointer ${
            index === active ? (isDark ? 'bg-[#3c4043]' : 'bg-gray-100') : ''
          }`}
        >
          <span className={`flex items-center gap-3 min-w-0 text-sm ${isDark ? 'text-white' : 'text-black'}`}>
            {entry.fromHistory ? <Clock className={icon} /> : <Search className={icon} />}
            <span className="truncate font-normal">
              <Highlight text={entry.text} query={query} />
            </span>
          </span>
          {entry.fromHistory && (
            <button
              type="button"
              aria-label={t('removeHistory')}
              onClick={(e) => onRemove(e, entry.text)}
              className={`p-1 rounded ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
            >
              <X className={icon} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
