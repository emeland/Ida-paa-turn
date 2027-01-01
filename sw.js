// Laget av bygg.mjs. Ikke rediger sw.js for hånd.
// Hver fil lagres under sin egen sjekksum, så en oppdatering bare henter filene som er endret.
const VERSJON = '1ce98074';
const FILER = {
 "index.html": "8e34de45ff35",
 "game.js": "74c3ab854c08",
 "manifest.webmanifest": "a9830cdd7e83",
 "lydfiler/m_bag.mp3": "a841a090590e",
 "lydfiler/m_dream.mp3": "a752ee6821f5",
 "lydfiler/m_fly.mp3": "2e5e121d65da",
 "lydfiler/m_map.mp3": "6451c5d40174",
 "lydfiler/m_o0.mp3": "661a3b1433c0",
 "lydfiler/m_o1.mp3": "cf231a84a1a7",
 "lydfiler/m_o2.mp3": "e8af851a3672",
 "lydfiler/m_o3.mp3": "971df03006c3",
 "lydfiler/m_o4.mp3": "315df3f06ed4",
 "lydfiler/m_o5.mp3": "1040d94d5036",
 "lydfiler/m_run.mp3": "13b2251361dd",
 "lydfiler/m_show.mp3": "b7f862bcdcbc",
 "lydfiler/m_sleep.mp3": "e4d724d2fb0a",
 "lydfiler/m_sneak.mp3": "0c8eab1ecfb8",
 "lydfiler/sfx.mp3": "50bc30897d18",
 "lydfiler/voice.mp3": "cee098ad70b3",
 "ikoner/apple-180.png": "f6fa8816b79f",
 "ikoner/favicon-48.png": "4f805104b5c4",
 "ikoner/ikon-192.png": "12628e5930e4",
 "ikoner/ikon-512.png": "23da4c27f0ba",
 "ikoner/maske-192.png": "5c7f384d3f82",
 "ikoner/maske-512.png": "22649114537e"
};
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
