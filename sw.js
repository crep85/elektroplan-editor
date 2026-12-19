/* Offline-Speicher für die App-Dateien. Pläne liegen in OneDrive, nicht hier. */
const V='epe-v7';
const SHELL=['./','index.html','config.js','manifest.webmanifest','brand/logo.png','icons/icon-192.png','vendor/msal-browser.min.js','vendor/jspdf.umd.min.js','vendor/jszip.min.js','vendor/pdf.min.js','vendor/pdf.worker.min.js','vendor/exceljs.min.js','verteiler.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('epe-v')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const fresh=e.request.mode==='navigate'||/\.(html|js|webmanifest)$/.test(u.pathname)&&!u.pathname.includes('/vendor/');
  if(fresh){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})));
});
