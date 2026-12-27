// Comprobación de las páginas estáticas: node paginas.check.ts
import assert from 'node:assert/strict';
import { buildPages, homeLinks } from './paginas.ts';
import { details } from './src/data/details.ts';
import { readFileSync } from 'node:fs';
const text = (s: string) => ({ es: s, en: s, pt: s, de: s, fr: s, it: s, hi: s });
const base = { aspect: 'coder' as const, link: 'https://github.com/a/b', year: '2026-12' };
const files = buildPages([
  { ...base, id: 'uno', image: '/previews/alli.webp', brand: { logo: '/logos/x.svg', tile: '#fff', bg: '#010203', fg: '#fff', accent: '#abc' }, title: text('A <b> & "c"'), description: text('</script>') },
  { ...base, id: 'dos', title: text('Pausado'), description: text('🚧 En mantenimiento') },
], '2026-12-26');
assert.deepEqual(files.map((f) => f.fileName), ['proyectos/uno/index.html', 'proyectos/index.html', 'en/projects/uno/index.html', 'en/projects/index.html', 'sitemap.xml', '404.html']);
const html = files[0].source;
assert.ok(html.includes('<h1>A &lt;b&gt; &amp; &quot;c&quot;</h1>'));
assert.equal(html.match(/<\/script>/g)?.length, 2); // datos estructurados y tema: el texto del proyecto no añade otro
assert.ok(html.includes('hreflang="en" href="https://limitcodev.github.io/en/projects/uno/"'));
assert.equal(files.at(-2)!.source.match(/<loc>/g)?.length, 5);
assert.ok(html.includes('src="/logos/x.svg"') && html.includes('background:#010203'));
assert.ok(!files[1].source.includes('class="logo"'));
assert.match(html, /<img src="\/previews\/alli\.webp" width="\d{3,4}" height="\d{3,4}"/);
const largo = `${'a'.repeat(90)}. ${'b'.repeat(90)}. ${'c'.repeat(90)}.`;
const metas = homeLinks([{ ...base, id: 'x', title: text('X'), description: text(largo) }, { ...base, id: 'y', title: text('Y'), description: text('🚧') }]);
assert.ok(metas.includes(`${'b'.repeat(90)}.</li>`) && !metas.includes('ccc') && !metas.includes('…') && !metas.includes('/y/'));
assert.ok(files.at(-1)!.source.includes('noindex') && !files.at(-2)!.source.includes('404'));
const ids = readFileSync('src/data/projects.ts', 'utf8');
for (const id of Object.keys(details)) assert.ok(ids.includes(`id: "${id}"`), `details.ts: no existe el proyecto ${id}`);
console.log('ok');
