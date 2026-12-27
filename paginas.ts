import type { Project } from './src/data/projects';
import { readFileSync } from 'node:fs';
import { displayYear } from './src/utils/search.ts';
import { details } from './src/data/details.ts';

// Una página HTML por proyecto e idioma. La app es una sola URL y abre las secciones con botones: sin estas páginas
// los buscadores no pueden descubrir los proyectos.
const SITE = 'https://limitcodev.github.io';
const NAME = 'Alex Josue Ynocencio Callirgos';
const LANGS = {
  es: { base: '/proyectos/', projects: 'Proyectos', home: 'Portafolio', code: 'Código', demo: 'Demo en vivo', all: 'Todos los proyectos', other: 'English', intro: `Proyectos de ${NAME} (LimitCodev), desarrollador backend, datos e IA en Lima, Perú.` },
  en: { base: '/en/projects/', projects: 'Projects', home: 'Portfolio', code: 'Code', demo: 'Live demo', all: 'All projects', other: 'Español', intro: `Projects by ${NAME} (LimitCodev), backend, data and AI developer in Lima, Peru.` },
} as const;
type Lang = keyof typeof LANGS;

// El mismo logo que la portada (src/app/components/Logo.tsx), con su fuente incluida.
const LOGO_FONT = readFileSync(new URL('./src/styles/fonts.css', import.meta.url), 'utf8');
const LOGO = [['J', '#4285f4'], ['o', '#ea4335'], ['o', '#fbbc04'], ['s', '#4285f4'], ['u', '#34a853'], ['e', '#ea4335']]
  .map(([letter, color]) => `<span style="color:${color}">${letter}</span>`).join('');

// Ancho y alto de una captura, leídos de su cabecera (WebP con pérdida): sin ellos el texto salta al cargar la imagen.
const imageSize = (image: string) => {
  const b = readFileSync(new URL(`./public${image}`, import.meta.url));
  if (b.toString('latin1', 12, 16) !== 'VP8 ') throw new Error(`${image}: se esperaba un WebP simple con pérdida`);
  return `width="${b.readUInt16LE(26) & 0x3fff}" height="${b.readUInt16LE(28) & 0x3fff}"`;
};

// GitHub Pages la sirve en cualquier dirección que no existe. Lleva al buscador las palabras de la dirección pedida.
const NOT_FOUND = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 | Alex Ynocencio</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.style.colorScheme=t}catch(e){}</script>
<style>
${LOGO_FONT}
:root{color-scheme:light dark}
body{box-sizing:border-box;min-height:100vh;min-height:100dvh;margin:0;padding:2rem 1rem;display:grid;place-content:center;justify-items:center;text-align:center;font:1.0625rem/1.6 system-ui,sans-serif;background:light-dark(#fff,#202124);color:light-dark(#202124,#e8eaed)}
a{color:light-dark(#1a0dab,#8ab4f8);text-underline-offset:.2em}
.joosue{font:500 4.5rem/1 Joosue,sans-serif;letter-spacing:-.025em;text-decoration:none}
h1{font-size:1.25rem;margin:1.5rem 0 0}p{margin:.25rem 0}
form{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;width:min(36rem,100%);margin:1.5rem 0}
input,button{box-sizing:border-box;min-height:2.75rem;font:inherit;color:inherit;border:1px solid light-dark(#747775,#8e918f);border-radius:99px;padding:0 1.25rem;background:light-dark(#fff,#303134)}
input{flex:1 1 14rem;min-width:0}
</style>
</head>
<body>
<a class="joosue" href="/" aria-label="Joosue">${LOGO}</a>
<main>
<h1>Esta página no existe</h1>
<p lang="en">This page does not exist</p>
<form action="/" role="search"><input type="search" name="q" aria-label="Buscar / Search" required><button>Buscar</button></form>
<p><a href="/proyectos/">Proyectos</a> · <a href="/en/projects/" lang="en" hreflang="en">Projects</a></p>
</main>
<script>try{document.querySelector('input').value=decodeURIComponent(location.pathname).split('/').filter(Boolean).pop().replace(/\\.html?$/,'').replace(/[-_]+/g,' ')}catch(e){}</script>
</body>
</html>
`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Frases enteras mientras quepan: Google recorta lo que sobra, pero un texto cortado a media frase se lee peor.
const summary = (s: string) => {
  const end = Math.max(s.lastIndexOf('. ', 200), s.length <= 200 ? s.length - 1 : -1);
  return end >= 60 ? s.slice(0, end + 1) : `${s.slice(0, s.lastIndexOf(' ', 152))}…`;
};

function page(lang: Lang, slug: string, title: string, description: string, image: string, body: string, data: object, brand?: Project['brand']) {
  const url = (l: Lang) => `${SITE}${LANGS[l].base}${slug}`;
  const other: Lang = lang === 'es' ? 'en' : 'es';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Alex Ynocencio</title>
<meta name="description" content="${esc(summary(description))}">
<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="es" href="${url('es')}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(summary(description))}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.style.colorScheme=t}catch(e){}</script>
<style>
${LOGO_FONT}
:root{color-scheme:light dark}
body{max-width:44rem;margin:0 auto;padding:1.5rem 1rem 3rem;font:1.0625rem/1.6 system-ui,sans-serif;background:light-dark(#fff,#202124);color:light-dark(#202124,#e8eaed)}
a{color:light-dark(#1a0dab,#8ab4f8)}
nav{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1.25rem}
.joosue{margin-right:auto;font:500 1.875rem/1 Joosue,sans-serif;letter-spacing:-.025em;text-decoration:none}
a{text-underline-offset:.2em}
.links a{display:inline-block;margin:.25rem .5rem .25rem 0;padding:.4rem 1rem;border:1px solid;border-radius:99px;text-decoration:none}
.links a:hover{text-decoration:underline}
h1{font-size:1.75rem;line-height:1.25;margin:2rem 0 .5rem}
h2{font-size:1.2rem;line-height:1.3;margin:1.75rem 0 .25rem}h2+p{margin-top:0}
img{max-width:100%;height:auto;border-radius:.5rem}
li{margin:.75rem 0}
${brand ? `html{background:${brand.bg}}body{background:${brand.bg};color:${brand.fg}}a{color:${brand.accent}}.logo{display:block;width:4rem;margin-top:2rem;padding:.4rem;box-sizing:border-box;background:${brand.tile}}\n` : ''}</style>
</head>
<body>
<nav><a class="joosue" href="/" aria-label="Joosue · ${LANGS[lang].home}">${LOGO}</a><a href="${LANGS[lang].base}">${LANGS[lang].projects}</a><a href="${LANGS[other].base}${slug}" hreflang="${other}" lang="${other}">${LANGS[other === 'en' ? 'es' : 'en'].other}</a></nav>
<main>
${body}
</main>
</body>
</html>
`;
}

// Enlaces a los proyectos en el HTML de la portada, para los robots que no ejecutan JavaScript.
export const homeLinks = (projects: Project[]) => projects.filter((p) => !p.description.es.startsWith('🚧'))
  .map((p) => `<li><a href="${LANGS.es.base}${p.id}/">${esc(p.title.es)}</a>: ${esc(summary(p.description.es))}</li>`).join('\n          ');

export function buildPages(projects: Project[], date: string) {
  const ready = projects.filter((p) => !p.description.es.startsWith('🚧'));
  const files: { fileName: string; source: string }[] = [];
  const author = { '@type': 'Person', name: NAME, alternateName: 'LimitCodev', url: `${SITE}/` };
  for (const lang of Object.keys(LANGS) as Lang[]) {
    const t = LANGS[lang];
    for (const p of ready) {
      const links = [p.demo && [t.demo, p.demo], p.link && [t.code, p.link]].filter(Boolean) as string[][];
      files.push({
        fileName: `${t.base.slice(1)}${p.id}/index.html`,
        source: page(lang, `${p.id}/`, p.title[lang], p.description[lang], p.image ?? '/og-image.png',
          `${p.brand ? `<img class="logo" src="${p.brand.logo}" alt="">\n` : ''}<h1>${esc(p.title[lang])}</h1>
<p>${esc(displayYear(p.year, lang))} · ${NAME}</p>
${p.image ? `<img src="${p.image}" ${imageSize(p.image)} alt="${esc(p.title[lang])}">\n` : ''}<p>${esc(p.description[lang])}</p>
${(details[p.id]?.[lang] ?? []).map(([title, text]) => `<h2>${esc(title)}</h2>\n<p>${esc(text)}</p>\n`).join('')}<p class="links">${links.map(([label, href]) => `<a href="${esc(href)}">${label}</a>`).join('')}</p>
<p><a href="${t.base}">${t.all}</a></p>`,
          { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title[lang], description: p.description[lang], url: `${SITE}${t.base}${p.id}/`, inLanguage: lang, sameAs: links.map(([, href]) => href), contributor: author }, p.brand),
      });
    }
    files.push({
      fileName: `${t.base.slice(1)}index.html`,
      source: page(lang, '', t.projects, t.intro, '/og-image.png',
        `<h1>${t.projects} · Alex Ynocencio</h1>
<p>${t.intro}</p>
<ul>
${ready.map((p) => `<li><a href="${t.base}${p.id}/">${esc(p.title[lang])}</a><br>${esc(summary(p.description[lang]))}</li>`).join('\n')}
</ul>`,
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.projects, url: `${SITE}${t.base}`, inLanguage: lang, author }),
    });
  }
  const urls = ['/', ...files.map((f) => `/${f.fileName.replace(/index\.html$/, '')}`)];
  files.push({
    fileName: 'sitemap.xml',
    source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${date}</lastmod></url>`).join('\n')}
</urlset>
`,
  });
  files.push({ fileName: '404.html', source: NOT_FOUND });
  return files;
}
