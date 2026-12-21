/* Fortune Foundry : fonctionne hors ligne */
const V='foundry-v19';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* la page : toujours la dernière version (« no-cache » demande au serveur si elle a changé, sans la retélécharger sinon).
   Réseau trop lent : après 3 s, on ouvre la copie gardée sur l'appareil et la nouvelle servira au prochain lancement. */
async function page(e){
 const old=await caches.match('./index.html');
 const net=fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(async res=>{if(res.ok&&!res.redirected){const c=await caches.open(V);await c.put('./index.html',res.clone())}return res});
 if(!old)return net;
 e.waitUntil(net.catch(()=>{}));
 return Promise.race([net.then(res=>res.ok?res:old),new Promise(r=>setTimeout(()=>r(old),3000))]).catch(()=>old);
}
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate'&&!u.pathname.endsWith('privacy.html')){e.respondWith(page(e));return}
  if(u.search)return;
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c))}return res})));return}
});
