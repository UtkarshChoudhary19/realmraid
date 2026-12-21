/* Bump V on every release so players get the new version. */
const V='realmraid-v161',CORE=['./','index.html','heroes.html','campaign.html','modes.html','how-to-play.html','about.html','manifest.webmanifest','favicon.ico','favicon.svg','icons/apple-touch-icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;                       /* Google / Firebase requests are never cached */
 const home=u.pathname==='/'||u.pathname.endsWith('/index.html'),key=(r.mode==='navigate'&&home)?'index.html':r;
 if(r.mode==='navigate'||u.pathname.endsWith('/config.js')||u.pathname.endsWith('/partners.json')){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(key,cp));return res}).catch(()=>caches.match(key).then(h=>h||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res&&res.status===200){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
