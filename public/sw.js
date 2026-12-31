// keeps the whole book on the device so it opens without internet; change the number in C with every update
const C='bok-14',F=['/','/paint.js','/art.js','/sound.js','/pages.js','/manifest.webmanifest','/icon-180.png','/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const key=e.request.mode==='navigate'?'/':u.pathname;
  e.respondWith(caches.match(key).then(hit=>hit||fetch(e.request)))});
