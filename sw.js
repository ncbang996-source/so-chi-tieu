const C='so-v1',F=["./", "manifest.webmanifest", "firebase-config.js", "icon-180.png", "icon-192.png", "lib/firebase-app-compat.js", "lib/firebase-auth-compat.js", "lib/firebase-firestore-compat.js", "font/latin-400.woff2", "font/latin-500.woff2", "font/latin-600.woff2", "font/latin-700.woff2", "font/latin-ext-400.woff2", "font/latin-ext-500.woff2", "font/latin-ext-600.woff2", "font/latin-ext-700.woff2", "font/vietnamese-400.woff2", "font/vietnamese-500.woff2", "font/vietnamese-600.woff2", "font/vietnamese-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('so-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Ưu tiên bản mới trên mạng; quá 3 giây hoặc mất mạng thì dùng bản đã lưu.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r});net.catch(()=>{});
  const old=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(Promise.race([net.catch(()=>null),new Promise(r=>setTimeout(r,3000))]).then(async r=>r||await old()||net));});
