// 인터넷이 없을 때도 앱이 열리게 한다. 연결돼 있으면 늘 새 버전을 먼저 받는다.
const C='mm-3',FILES=['./','favicon.svg','favicon-32.png','apple-touch-icon.png','icon-192.png','manifest.webmanifest','crowd-cheer.mp3?2','crowd-bed.mp3'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('mm-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request.mode==='navigate'?new Request(u.href,{cache:'no-cache'}):e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(key,c)))}return r}).catch(async()=>await caches.match(key,{ignoreSearch:true})||Response.error()))});
