import { Language } from '../utils/translations';
import mimoLogo from '@/assets/mimo.png';
import codeforcesLogo from '@/assets/codeforces.png';
import hackerrankLogo from '@/assets/hackerrank.png';

// Plataformas donde practico de vez en cuando (sin perfil que mostrar todavía).
const practico: Platform['stats'] = {
  es: ['🎯 Practico aquí en mis ratos libres'],
  en: ['🎯 I practise here in my spare time'],
  pt: ['🎯 Pratico aqui nas horas vagas'],
  de: ['🎯 Hier übe ich in meiner Freizeit'],
  fr: ['🎯 Je m’entraîne ici pendant mon temps libre'],
  it: ['🎯 Mi esercito qui nel tempo libero'],
  hi: ['🎯 खाली समय में यहाँ अभ्यास करता हूँ'],
};

export interface Platform {
  id: string;
  name: string;
  logo: string;
  url: string;
  stats: {
    [key in Language]: string[];
  };
  color: string;
}

export const platforms: Platform[] = [
  {
    id: 'hackerrank',
    name: 'HackerRank',
    logo: hackerrankLogo,
    url: 'https://www.hackerrank.com/profile/callirgos_josue1',
    stats: {
      es: ["⭐ Python: 2 estrellas", "⭐ C++ y Java: 1 estrella", "🏅 30 Days of Code: 1 estrella"],
      en: ["⭐ Python: 2 stars", "⭐ C++ and Java: 1 star", "🏅 30 Days of Code: 1 star"],
      pt: ["⭐ Python: 2 estrelas", "⭐ C++ e Java: 1 estrela", "🏅 30 Days of Code: 1 estrela"],
      de: ["⭐ Python: 2 Sterne", "⭐ C++ und Java: 1 Stern", "🏅 30 Days of Code: 1 Stern"],
      fr: ["⭐ Python : 2 étoiles", "⭐ C++ et Java : 1 étoile", "🏅 30 Days of Code : 1 étoile"],
      it: ["⭐ Python: 2 stelle", "⭐ C++ e Java: 1 stella", "🏅 30 Days of Code: 1 stella"],
      hi: ["⭐ Python: 2 तारे", "⭐ C++ और Java: 1 तारा", "🏅 30 Days of Code: 1 तारा"],
    },
    color: '#00EA64',
  },
  {
    id: 'codeforces',
    name: 'CodeForces',
    logo: codeforcesLogo,
    url: '',
    stats: practico,
    color: '#1F8ACB',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    logo: '/logos/leetcode.svg',
    url: '',
    stats: practico,
    color: '#FFA116',
  },
  {
    id: 'mimo',
    name: 'Mimo',
    logo: mimoLogo,
    url: '',
    stats: practico,
    color: '#6C63FF',
  },
  {
    id: 'stackoverflow',
    name: 'Stack Overflow',
    logo: '/logos/stackoverflow.svg',
    url: '',
    stats: practico,
    color: '#F48024',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    logo: '/logos/codechef.svg',
    url: '',
    stats: practico,
    color: '#5B4638',
  },
];