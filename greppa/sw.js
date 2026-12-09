// Den gamla adressen /greppa/ – avregistrerar sig själv så att sidan kan skicka vidare till /funk/
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>self.registration.unregister())));
