// Installering og oppdatering. Gjør ingenting når spillet vises inne i en annen side.
const $ = q => document.querySelector(q), egen = window.top === window.self;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installert = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
let tilbud = null, klar = null, laster = false;
export const kanInstallere = () => egen && !installert && (!!tilbud || ios);
export async function installer() {
  if (tilbud) { const t = tilbud; tilbud = null; t.prompt(); await t.userChoice.catch(() => {}); visKnapp(); }
  else if (ios) $('#ioshjelp').hidden = false;
}
let paTittel = () => false;
export const visKnapp = () => { $('#inst').hidden = !(kanInstallere() && paTittel()); };
export function startApp({ tittel, rolig, lukk }) {
  paTittel = tittel;
  $('#ioshjelp').onclick = () => { $('#ioshjelp').hidden = true; };
  if (!egen) return;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); tilbud = e; visKnapp(); });
  addEventListener('appinstalled', () => { tilbud = null; $('#inst').hidden = true; });
  visKnapp();
  if (!('serviceWorker' in navigator) || !isSecureContext) return;
  const hadde = !!navigator.serviceWorker.controller;
  // ny versjon tas i bruk når barnet er på kartet, aldri midt i et spill
  const prov = () => { if (klar && rolig()) klar.postMessage('oppdater'); };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadde || laster) return; laster = true; lukk(); setTimeout(() => location.reload(), 600); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    const folg = w => w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { klar = w; prov(); } });
    if (reg.waiting && navigator.serviceWorker.controller) { klar = reg.waiting; prov(); }
    folg(reg.installing); reg.addEventListener('updatefound', () => folg(reg.installing));
    const sjekk = () => { if (!document.hidden && navigator.onLine) reg.update().catch(() => {}); };
    setInterval(sjekk, 30 * 60e3); document.addEventListener('visibilitychange', sjekk); setInterval(prov, 2500);
  }).catch(() => {});
  if (installert) navigator.storage?.persist?.().catch(() => {});
}
