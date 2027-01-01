// Laget av bygg.mjs. Ikke rediger docs/sw.js for hånd.
// Hver fil lagres under sin egen sjekksum, så en oppdatering bare henter filene som er endret.
const VERSJON = '__VERSJON__';
const FILER = __FILER__;
const LAGER = 'ida-filer', ROT = new URL('./', self.location).href;
const nokkel = n => `${ROT}${n}?h=${FILER[n]}`;

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(LAGER);
  for (const n of Object.keys(FILER)) {
    if (await c.match(nokkel(n))) continue;
    const r = await fetch(nokkel(n), { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${n}: ${r.status}`);
    // GitHub Pages kan vise en gammel fil rett etter en opplasting: sjekk innholdet
    const b = await r.clone().arrayBuffer(), d = await crypto.subtle.digest('SHA-256', b);
    const h = [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 12);
    if (h !== FILER[n]) throw new Error(`${n} er ikke ferdig publisert`);
    await c.put(nokkel(n), r);
  }
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(LAGER), behold = new Set(Object.keys(FILER).map(nokkel));
  for (const r of await c.keys()) if (!behold.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('message', e => { if (e.data === 'oppdater') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(ROT)) return;
  let n = u.pathname.slice(new URL(ROT).pathname.length);
  if (e.request.mode === 'navigate' || n === '') n = 'index.html';
  if (!(n in FILER)) return;
  e.respondWith((async () => (await (await caches.open(LAGER)).match(nokkel(n))) || fetch(e.request))());
});
