/* Service Worker – macht Agrar Atlas offline nutzbar.
   APP_VERSION hochzählen, wenn sich index.html/Icons ändern.
   DATA_VERSION nur hochzählen, wenn eine neue daten.bin hochgeladen wird. */
const APP_VERSION='agraratlas-app-v4';
const DATA_VERSION='agraratlas-data-v1';
const APP_FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
const isData=u=>new URL(u,location.href).pathname.endsWith('/daten.bin');
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const app=await caches.open(APP_VERSION);await app.addAll(APP_FILES);
  const data=await caches.open(DATA_VERSION);
  if(!(await data.match('daten.bin'))){
    // Daten aus älterem Speicher übernehmen statt neu herunterzuladen
    for(const k of await caches.keys()){if(k===DATA_VERSION||!k.startsWith('agrar'))continue;const c=await caches.open(k);const r=(await c.match('daten.bin'))||(await c.match(new Request('daten.bin'),{ignoreSearch:true}));if(r&&!k.includes('-data-')){await data.put('daten.bin',r);break}}
    if(!(await data.match('daten.bin')))await data.add('daten.bin');
  }
  await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==APP_VERSION&&x!==DATA_VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const timeout=(p,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(v=>{clearTimeout(t);res(v)},e=>{clearTimeout(t);rej(e)})});
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  if(isData(req.url)){ // große Datendatei: immer aus dem Speicher (spart Datenvolumen)
    e.respondWith(caches.open(DATA_VERSION).then(c=>c.match('daten.bin').then(r=>r||fetch(req).then(res=>{if(res.ok)c.put('daten.bin',res.clone());return res}))));return}
  // Seite & Rest: erst Netz (max. 4 s), sonst gespeicherte Version
  e.respondWith(caches.open(APP_VERSION).then(c=>timeout(fetch(req),4000).then(res=>{if(res.ok)c.put(req,res.clone());return res})
    .catch(()=>c.match(req,{ignoreSearch:true}).then(r=>r||c.match('index.html')))));
});
