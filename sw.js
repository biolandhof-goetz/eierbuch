importScripts('./asset-list.js');
importScripts('./reminder-worker.js');
const CACHE='eierbuch-shell-v5';
const SHELL=['./','./index.html','./asset-list.js','./bootstrap.js','./reminder-worker.js',...Object.values(globalThis.APP_PARTS).flat().map(n=>'./'+n),'./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin(or!==self.location.origin)return;event.respondWith(caches.match(event.request).then(rit=>hit||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}return response}))) });
