'use strict';
const CACHE = 'steadyroots-india-free-v4-2';
const FILES = ['./', './index.html', './finance-engine.js', './manifest.webmanifest', './assets/steadyroots-app-icon-512.png', './assets/steadyroots-launcher-1024.png', './assets/steadyroots-full-logo.webp', './assets/steadyroots-splash.webp', './assets/steadyroots-ai-coach.webp'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('steadyroots-india-free-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
