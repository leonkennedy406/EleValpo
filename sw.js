const CACHE='ascensores-valparaiso-v10';
const LOCAL=['./','./index.html','./styles.css','./app.js','./data.js','./translations-extra.js','./photos.js','./histories.js','./config.js','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest','./media/photos/no-disponible.png','./media/photos/la-cruz.png','./media/photos/van-buren.png','./media/photos/san-juan.png','./media/photos/panteon.png','./media/photos/ferroviario.png','./media/photos/esmeralda.png','./media/photos/placeres.png','./media/photos/las-canas.png','./media/photos/perdices.png','./media/photos/arrayan.png','./media/photos/santo-domingo.png','./media/photos/ramaditas-referencia.jpg','./media/photos/delicias-referencia.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(LOCAL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    // Se prioriza la versión publicada para evitar quedarse con imágenes y JS antiguos al actualizar Netlify.
    try{const response=await fetch(e.request);if(response.ok)cache.put(e.request,response.clone());return response;}
    catch{const offline=await cache.match(e.request);if(offline)return offline;throw new Error('Recurso sin conexión');}
  })());
});
