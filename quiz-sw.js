/* Cache the game after the first successful online visit. */
const CACHE="pp2-quiz-time-v2.1.1";
const FILES=["./","./index.html","./quiz.webmanifest","./assets/v2/quiz.css?v=2.1.1","./assets/v2/questions.js?v=2.1.1","./assets/v2/engine.js?v=2.1.1","./assets/v2/sound.js?v=2.1.1","./assets/v2/sounds/correct.mp3","./assets/v2/sounds/wrong.mp3","./assets/v2/sounds/tick.mp3","./assets/v2/quiz.js?v=2.1.1","./assets/favicon/favicon-32x32.png","./assets/favicon/apple-touch-icon.png","./assets/favicon/android-chrome-192x192.png","./assets/favicon/android-chrome-512x512.png",...["arts","geography","history","literature","music","science","sports"].map(c=>"./assets/images/"+c+".png")];
const gameUrls=new Set(FILES.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("pp2-quiz-time-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);if(url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
  if(event.request.mode==="navigate"){
    // Only the new game entry point receives an offline fallback; never replace the original edition.
    const relative=url.pathname.slice(new URL(self.registration.scope).pathname.length);
    if(relative!==""&&relative!=="index.html")return;
    event.respondWith(fetch(event.request).catch(()=>caches.open(CACHE).then(cache=>cache.match("./index.html"))));return;
  }
  if(gameUrls.has(url.href))event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(event.request))||fetch(event.request)));
});
