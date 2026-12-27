import { useState } from 'react';

const STORAGE_KEY = 'joosue_search_history';
const MAX_HISTORY_ITEMS = 10;

const read = (): string[] => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(stored) ? stored.filter((item) => typeof item === 'string') : [];
  } catch { return []; } // bloqueado o dañado: se empieza sin historial
};

export function useSearchHistory() {
  const [history, setHistory] = useState(read);

  // Se guarda aquí y no en un efecto: al buscar desde la portada la barra se desmonta antes de que el efecto corra.
  const save = (next: string[]) => {
    setHistory(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* sin memoria */ }
  };

  return {
    history,
    addToHistory: (query: string) => { if (query.trim()) save([query, ...history.filter((item) => item !== query)].slice(0, MAX_HISTORY_ITEMS)); },
    removeFromHistory: (query: string) => save(history.filter((item) => item !== query)),
  };
}
