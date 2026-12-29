// Abre o app mesmo com internet ruim. Dados dos alunos nunca ficam neste cache.
const C='mkteam-7fea30cf',F=['./','config.js',"logo.png", "icone-192.png", "icone-512.png", "icone-maskable.png", "icone-apple.png", "jspdf.umd.min.js", "supabase.js", "logo-n.png", "marca-txt.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(/\.(bin|png|mp4)$|(corpo3d|supabase|jspdf[.\w]*)\.js$/.test(new URL(q.url).pathname)){e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(r=>{if(r.ok&&r.status===200){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r})));return}
  e.respondWith(fetch(q).then(r=>{if(r.ok&&r.status===200){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('./'):Response.error()))))});
