/*
 * This site no longer uses a service worker.
 *
 * Browsers that visited the old site still have the old worker registered
 * under this URL. When they load this file as its update, it deletes all
 * caches, removes itself and reloads the open pages once.
 */
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map(key => caches.delete(key)))
      await self.registration.unregister()

      const clients = await self.clients.matchAll({ type: 'window' })
      clients.forEach(client => client.navigate(client.url))
    })()
  )
})
