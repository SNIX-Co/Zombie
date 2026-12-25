// Zombie Mazoutbic : garde le jeu sur l'appareil. Il démarre plus vite, et il marche sans réseau (sauf le multijoueur).
// La page est toujours cherchée en ligne d'abord ; les gros fichiers sortent de la mémoire, puis sont vérifiés en arrière-plan.
const V = new URL(location.href).searchParams.get('v') || 'v5', C = 'zm-' + V, BASE = new URL('./', location.href).pathname, seen = new Set();
const FILES = ["amb_city.mp3","amb_night.mp3","face_ali.jpg","face_martinetti.png","face_pratish.jpg","favicon.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","music_menu.mp3","p_ouch.mp3","p_ough.mp3","peerjs.min.js","s_crash.mp3","s_martinetti.mp3","s_missile_a.mp3","s_missile_b.mp3","s_missile_boom.mp3","tac-400.woff2","tac-600.woff2","tac-700.woff2","three.bundle.js","w_empty.mp3","w_explosion.mp3","w_flare.mp3","w_k17.mp3","w_k17_reload.mp3","w_minigun_end.mp3","w_minigun_loop.mp3","w_pistol.mp3","w_sniper.mp3","z_dying1.mp3","z_dying2.mp3","z_dying3.mp3","z_groan1.mp3","z_groan2.mp3","z_groan3.mp3","z_groan4.mp3","z_growl.mp3","z_screech.mp3","z_sfx.mp3"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil((async () => { const c = await caches.open(C); for (const f of ['./', ...FILES]) try { if (!(await c.match(f, { ignoreSearch: true }))) { const r = await fetch(f, { cache: 'no-cache' }); if (r.ok) await c.put(f, r); } } catch (x) { } })()); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('zm-') && k !== C) await caches.delete(k); await self.clients.claim(); })()));
const key = u => u.pathname === BASE || u.pathname === BASE + 'index.html' ? './' : u.pathname.slice(BASE.length);
async function page(u) { // en ligne d'abord, avec un délai maximum
  const c = await caches.open(C); try { const r = await Promise.race([fetch(u.href, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(() => no(new Error('délai')), 6000))]); if (r.ok) { c.put('./', r.clone()); return r; } } catch (x) { } return (await c.match('./')) || (await caches.match('./')) || Response.error();
}
async function file(e, u) {
  const c = await caches.open(C), k = key(u), m = await c.match(k, { ignoreSearch: true }), get = () => fetch(u.href, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(k, r.clone()); return r; }); if (!m) { seen.add(k); return get().catch(async () => (await caches.match(k, { ignoreSearch: true })) || Response.error()); }
  if (!seen.has(k)) { seen.add(k); e.waitUntil(new Promise(r => setTimeout(r, 4000)).then(get).catch(() => { })); } return m;
}
self.addEventListener('fetch', e => { const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(BASE) || /[?&](nocache|h)=/.test(u.search) || /\.glb$|city_colliders/.test(u.pathname) || q.headers.has('range')) return; e.respondWith(q.mode === 'navigate' || key(u) === './' ? page(u) : file(e, u)); });
