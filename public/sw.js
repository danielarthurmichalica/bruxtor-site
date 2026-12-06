/* BRUXTOR Budget: keeps the calculator working offline, on set without signal */
const C='bx-budget-v1';
const CORE=['cost.html','app.webmanifest','icons/app-192.png','icons/app-512.png','icons/app-180.png','favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const isCalc=u.origin===location.origin&&/\/cost(\.html)?$/.test(u.pathname);
  const isFont=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(isCalc){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('cost.html',cp));return res}).catch(()=>caches.match('cost.html')));return}
  if(isFont||CORE.some(p=>u.pathname.endsWith('/'+p))){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))}});
