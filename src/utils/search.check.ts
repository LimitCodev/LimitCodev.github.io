// Comprobación rápida del buscador: node src/utils/search.check.ts
import assert from 'node:assert/strict';
import { matches, dateKey, displayYear, githubImage } from './search.ts';
assert.ok(matches('hackaton', 'NASA hackathon'));
assert.ok(matches('Hackatón nasa', 'nasa HACKATHON 2026'));
assert.ok(!matches('rust python', 'solo python'));
assert.ok(dateKey('2026-11') > dateKey('2026-07-01'));
assert.ok(dateKey('2026') > dateKey('2025-12'));
assert.equal(dateKey(undefined), -1);
assert.equal(displayYear('2024 - 2028', 'es'), '2024 - 2028');
assert.match(displayYear('2026-11', 'es'), /nov/i);
assert.equal(githubImage('https://github.com/LimitCodev/VigiaCallao'), 'https://opengraph.githubassets.com/portafolio/LimitCodev/VigiaCallao');
assert.equal(githubImage('https://bluetalk-beta.vercel.app'), undefined);
console.log('ok');
