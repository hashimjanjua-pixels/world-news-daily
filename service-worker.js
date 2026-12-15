"use strict";

var CACHE_NAME = "world-news-daily-v1";
var SHELL_FILES = [
  "./",
  "./index.html",
  "./news.json",
  "./manifest.webmanifest",
  "./assets/icon.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(SHELL_FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) {
          return key.indexOf("world-news-daily-") === 0 && key !== CACHE_NAME;
        }).map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  var newsUrl = new URL("./news.json", self.registration.scope);
  if (requestUrl.pathname === newsUrl.pathname) {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          if (!response.ok) return response;
          return caches.open(CACHE_NAME)
            .then(function (cache) {
              return cache.put(newsUrl.href, response.clone()).then(function () { return response; });
            });
        })
        .catch(function (error) {
          return caches.match(newsUrl.href).then(function (cached) {
            if (cached) return cached;
            throw error;
          });
        })
    );
    return;
  }

  if (request.mode === "navigate") {
    var indexUrl = new URL("./index.html", self.registration.scope);
    event.respondWith(
      fetch(request).catch(function () {
        return caches.match(indexUrl.href).then(function (cached) {
          if (cached) return cached;
          throw new Error("The site is not available offline yet.");
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cached) {
      return cached || fetch(request);
    })
  );
});
