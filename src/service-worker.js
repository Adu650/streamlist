/* eslint-disable no-restricted-globals */
import { clientsClaim } from "workbox-core";
import { precacheAndRoute, cleanupOutdatedCaches, createHandlerBoundToURL } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { StaleWhileRevalidate, CacheFirst } from "workbox-strategies";
import { ExpirationPlugin } from "workbox-expiration";

self.skipWaiting();
clientsClaim();

// The manifest will be injected at build time by CRA's Workbox integration
precacheAndRoute(self.__WB_MANIFEST || []);
cleanupOutdatedCaches();

// App shell: serve index.html for navigations (SPA offline)
registerRoute(
  ({ request }) => request.mode === "navigate",
  createHandlerBoundToURL(process.env.PUBLIC_URL + "/index.html")
);

// Static build assets (webpack chunks, CSS, etc.)
registerRoute(
  ({ url }) => url.origin === self.location.origin && url.pathname.startsWith("/static/"),
  new CacheFirst({
    cacheName: "static-assets",
    plugins: [new ExpirationPlugin({ maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 })],
  })
);

// TMDB images (cache, refresh in background)
registerRoute(
  ({ url }) => url.origin === "https://image.tmdb.org",
  new StaleWhileRevalidate({
    cacheName: "tmdb-images",
    plugins: [new ExpirationPlugin({ maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 14 })],
  })
);

// TMDB API responses (short-lived cache)
registerRoute(
  ({ url }) => url.origin === "https://api.themoviedb.org",
  new StaleWhileRevalidate({
    cacheName: "tmdb-api",
    plugins: [new ExpirationPlugin({ maxEntries: 80, maxAgeSeconds: 60 * 60 * 12 })],
  })
);

// Your own page images (if any)
registerRoute(
  ({ url }) => url.origin === self.location.origin && url.pathname.match(/\.(png|jpg|jpeg|gif|webp|svg)$/i),
  new StaleWhileRevalidate({
    cacheName: "local-images",
    plugins: [new ExpirationPlugin({ maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 })],
  })
);
