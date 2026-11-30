import { Language } from '../utils/translations';
import mimoLogo from 'figma:asset/6a85f52cf81aa07feeb1f6276a6b964fb4f16a98.png';
import codeforcesLogo from 'figma:asset/c81a8ca19d19387010ddd279b3b18b7203ad207f.png';
import hackerrankLogo from 'figma:asset/d77a430d1edd83370bc8a4b66138f531e45a64bc.png';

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
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png',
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
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Stack_Overflow_icon.svg',
    url: '',
    stats: practico,
    color: '#F48024',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    logo: 'https://cdn.codechef.com/images/cc-logo.svg',
    url: '',
    stats: practico,
    color: '#5B4638',
  },
];