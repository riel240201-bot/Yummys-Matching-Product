// Service worker Yummys Matching Product. Naikkan nomor V setiap kali ada pembaruan file agar cache lama diganti.
const V='ymp-v2',CORE=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "assets/m0.webp", "assets/m1.webp", "assets/m2.webp", "assets/m3.webp", "assets/m4.webp", "assets/n0.webp", "assets/n1.webp", "assets/n10.webp", "assets/n11.webp", "assets/n12.webp", "assets/n13.webp", "assets/n14.webp", "assets/n15.webp", "assets/n2.webp", "assets/n3.webp", "assets/n4.webp", "assets/n5.webp", "assets/n6.webp", "assets/n7.webp", "assets/n8.webp", "assets/n9.webp", "assets/p0.webp", "assets/p1.webp", "assets/p2.webp", "assets/p3.webp", "assets/p4.webp", "assets/p5.webp", "assets/p6.webp", "assets/p7.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&(res.type==='basic'||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit)));
});
