const CARTO_TILE_HOST = /^(?:[abcd]\.)?basemaps\.cartocdn\.com$/i;
const CARTO_TILE_PATH = /^\/(?:dark_all|light_all)\/(\d+)\/(\d+)\/(\d+)(?:@2x)?\.png$/;

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);
  if (requestUrl.protocol !== "https:" || !CARTO_TILE_HOST.test(requestUrl.hostname)) return;

  const tile = requestUrl.pathname.match(CARTO_TILE_PATH);
  if (!tile) return;

  // Use the public OpenStreetMap raster tiles instead of CARTO tiles.
  // The standard OSM tile service does not require an API key.
  const osmUrl = `https://tile.openstreetmap.org/${tile[1]}/${tile[2]}/${tile[3]}.png`;
  event.respondWith(fetch(osmUrl, { mode: "cors", credentials: "omit" }));
});
