const CACHE_NAME = "kulzzy-install-page-v1";

const APP_FILES = [
"/install/",
"/install/index.html",
"/install/manifest.webmanifest",
"/icon-192.png",
"/icon-512.png"
];

self.addEventListener("install", function(event){

event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
        return cache.addAll(APP_FILES);
    })
);

self.skipWaiting();

});

self.addEventListener("activate", function(event){

event.waitUntil(
    caches.keys().then(function(names){

        return Promise.all(
            names.map(function(name){

                if(
                    name.startsWith("kulzzy-install-page-") &&
                    name !== CACHE_NAME
                ){

                    return caches.delete(name);

                }

            })
        );

    })
);

self.clients.claim();

});

self.addEventListener("fetch", function(event){

if(event.request.method !== "GET") return;

const url = new URL(event.request.url);

if(url.origin !== self.location.origin) return;

if(
    event.request.mode === "navigate" ||
    event.request.destination === "document"
){

    event.respondWith(
        fetch(event.request).catch(async function(){

            return await caches.match("/install/") ||
                   await caches.match("/install/index.html");

        })
    );

    return;

}

event.respondWith(
    fetch(event.request).catch(function(){

        return caches.match(event.request);

    })
);

});
