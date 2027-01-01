// Bygger spillet til rotmappen, som GitHub Pages viser fram.  Kjør: npm install && npm run bygg
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, copyFileSync, readdirSync } from 'node:fs';
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: 'game.js', legalComments: 'eof', logLevel: 'warning' });
copyFileSync('src/index.html', 'index.html');
const filer = {}, mappe = d => readdirSync(d).sort().map(f => `${d}/${f}`);
const liste = ['index.html', 'game.js', 'manifest.webmanifest', ...mappe('lydfiler'), ...mappe('ikoner').filter(f => !/skjerm|delebilde/.test(f))];
for (const f of liste) filer[f] = createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 12);
const versjon = createHash('sha256').update(JSON.stringify(filer)).digest('hex').slice(0, 8);
writeFileSync('sw.js', readFileSync('src/sw.mal.js', 'utf8').replace('__VERSJON__', versjon).replace('__FILER__', JSON.stringify(filer, null, 1)));
console.log('versjon', versjon, Object.keys(filer).length, 'filer');
