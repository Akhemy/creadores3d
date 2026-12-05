/* ════════════════════════════════════════
   Creador@s3D — Service Worker de AUTODESINSTALACIÓN
   La web dejó de ser PWA el 24/05/2026. Este archivo existe solo
   para que los navegadores que todavía tengan instalado el service
   worker viejo lo eliminen junto con su caché.
   Se puede borrar a partir de mediados de 2027.
   ════════════════════════════════════════ */

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // 1. Borrar todas las cachés que dejó la PWA
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));

    // 2. Desregistrar este service worker
    await self.registration.unregister();

    // 3. Recargar las pestañas abiertas para que carguen la web sin SW
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});
