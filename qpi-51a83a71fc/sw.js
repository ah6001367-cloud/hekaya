var V='qpi-a3';
var FILES=['./','index.html','style.css','app.js','data.enc.js','manifest.json','icon-192.png','icon-512.png','fonts/plex-400.ttf','fonts/plex-600.ttf','fonts/plex-700.ttf'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){if(r&&r.ok){var c=r.clone();caches.open(V).then(function(h){h.put(e.request,c)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
