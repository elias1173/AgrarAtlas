/* Service Worker – macht die Auswertung offline nutzbar.
   Bei neuen Daten oder neuer Version: VERSION hochzählen. */
const VERSION='agraratlas-v1';
const FILES=['./','index.html','daten.bin','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const timeout=(p,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(v=>{clearTimeout(t);res(v)},e=>{clearTimeout(t);rej(e)})});
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  // Große Datendatei: immer aus dem Speicher (spart Datenvolumen unterwegs)
  if(url.pathname.endsWith('/daten.bin')){
    e.respondWith(caches.open(VERSION).then(c=>c.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{if(res.ok)c.put(req,res.clone());return res}))));return}
  // Seite & Rest: erst Netz (max. 4 s), sonst gespeicherte Version
  e.respondWith(caches.open(VERSION).then(c=>timeout(fetch(req),4000).then(res=>{if(res.ok)c.put(req,res.clone());return res})
    .catch(()=>c.match(req,{ignoreSearch:true}).then(r=>r||c.match('index.html')))));
});
