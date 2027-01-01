// Bygger spillet til docs/, som GitHub Pages viser fram.  Kjør: npm install && npm run bygg
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, copyFileSync, readdirSync, statSync } from 'node:fs';
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: 'docs/game.js', legalComments: 'eof', logLevel: 'warning' });
copyFileSync('src/index.html', 'docs/index.html');
const ut = [], ga = (d, p = '') => readdirSync(d).sort().forEach(f => statSync(`${d}/${f}`).isDirectory() ? ga(`${d}/${f}`, `${p}${f}/`) : ut.push(p + f));
ga('docs');
const utenfor = /^(sw\.js|\.nojekyll|ikoner\/(skjerm|delebilde).*)$/, filer = {};
for (const f of ut) if (!utenfor.test(f)) filer[f] = createHash('sha256').update(readFileSync(`docs/${f}`)).digest('hex').slice(0, 12);
const versjon = createHash('sha256').update(JSON.stringify(filer)).digest('hex').slice(0, 8);
writeFileSync('docs/sw.js', readFileSync('src/sw.mal.js', 'utf8').replace('__VERSJON__', versjon).replace('__FILER__', JSON.stringify(filer, null, 1)));
console.log('versjon', versjon, Object.keys(filer).length, 'filer');
