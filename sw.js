// Created by Mahamadou Issiaka MAIGA (MAIGUS)
// SPDX-License-Identifier: GPL-3.0-or-later
// Change VERSION at each release (same number in version.txt, manifest.json and index.html).
const VERSION = '1.1.0';
const PREFIX = 'script-sound-studio-', CACHE_NAME = PREFIX + VERSION;
const ASSETS = ['./', './index.html', './manifest.json', './version.txt', './icons/icon.svg', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-192.png', './icons/icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
// Only remove this tool's old caches: other tools can share the same address.
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIX) && x !== CACHE_NAME).map(x => caches.delete(x))))); self.clients.claim(); });
// Page, version.txt and manifest: network first (updates), cache when offline. Icons: cache first.
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const net = () => fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(CACHE_NAME).then(k => k.put(r, c)); } return x; });
  const page = r.mode === 'navigate' || /(\.html|version\.txt|manifest\.json)$/.test(new URL(r.url).pathname);
  e.respondWith(page ? net().catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()))) : caches.match(r).then(x => x || net()));
});
