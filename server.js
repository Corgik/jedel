const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const db = require('./db');

const HOST = '127.0.0.1';
const PORT = 4173;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8'
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

const ALLOWED_STATIC = new Set(['index.html', 'about.html', 'styles.css', 'app.js', 'routes-data.js', 'graph-engine.js', 'favicon.svg']);
const YANDEX_GEOCODER_KEY = process.env.YANDEX_GEOCODER_KEY || '5750c192-c7f3-4503-9f13-94cdca1008b4';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let bytes = 0;
    let settled = false;
    req.on('data', (chunk) => {
      if (settled) return;
      bytes += chunk.length;
      if (bytes > 1e6) {
        settled = true;
        const err = new Error('Payload too large');
        err.status = 413;
        req.destroy();
        reject(err);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (settled) return;
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        const err = new Error('Invalid JSON');
        err.status = 400;
        reject(err);
      }
    });
    req.on('error', (err) => {
      if (!settled) {
        settled = true;
        reject(err);
      }
    });
  });
}

async function handleApi(req, res, parsedUrl) {
  const pathname = parsedUrl.pathname;
  const method = req.method || 'GET';

  try {
    if (pathname === '/api/places' && method === 'GET') {
      const cat = parsedUrl.searchParams.get('cat') || undefined;
      const q = parsedUrl.searchParams.get('q') || undefined;
      return sendJson(res, 200, { items: db.getPlaces({ cat, q }) });
    }

    const revMatch = pathname.match(/^\/api\/places\/([^/]+)\/reviews$/);
    if (revMatch) {
      let placeId;
      try {
        placeId = decodeURIComponent(revMatch[1]);
      } catch {
        return sendJson(res, 400, { error: 'Invalid placeId' });
      }
      if (method === 'GET') {
        return sendJson(res, 200, { items: db.getReviews(placeId) });
      }
      if (method === 'POST') {
        const body = await readJsonBody(req);
        const result = db.addReview(placeId, body);
        if (result && result.notFound) return sendJson(res, 404, { error: 'Place not found' });
        if (!result) return sendJson(res, 400, { error: 'Comment required' });
        return sendJson(res, 201, result);
      }
    }

    if (pathname === '/api/events' && method === 'GET') {
      return sendJson(res, 200, { items: db.getEvents() });
    }

    if (pathname === '/api/events' && method === 'POST') {
      const body = await readJsonBody(req);
      if (
        !Number.isFinite(body.lat) ||
        !Number.isFinite(body.lon) ||
        Math.abs(body.lat) > 90 ||
        Math.abs(body.lon) > 180
      ) {
        return sendJson(res, 400, { error: 'Valid lat and lon required' });
      }
      return sendJson(res, 201, { item: db.addEvent(body) });
    }

    const confirmMatch = pathname.match(/^\/api\/events\/(\d+)\/confirm$/);
    if (confirmMatch && method === 'POST') {
      const item = db.confirmEvent(confirmMatch[1]);
      if (!item) return sendJson(res, 404, { error: 'Event not found' });
      return sendJson(res, 200, { item });
    }

    const delMatch = pathname.match(/^\/api\/events\/(\d+)$/);
    if (delMatch && method === 'DELETE') {
      const resDel = db.deleteEvent(delMatch[1]);
      if (!resDel) return sendJson(res, 404, { error: 'Event not found' });
      return sendJson(res, 200, resDel);
    }

    if (pathname === '/api/search/history' && method === 'GET') {
      return sendJson(res, 200, { items: db.getRecentSearches() });
    }

    if (pathname === '/api/search/history' && method === 'POST') {
      const body = await readJsonBody(req);
      if (!body.placeId || !db.logSearch(String(body.placeId))) {
        return sendJson(res, 404, { error: 'Place not found' });
      }
      return sendJson(res, 200, { ok: true });
    }

    // Server-side IRL network geolocation cascade (zero browser CORS / adblock issues)
    if (pathname === '/api/locate' && method === 'GET') {
      const providers = [
        async () => {
          const r = await fetch('http://ip-api.com/json/?fields=status,lat,lon,city,regionName', { signal: AbortSignal.timeout(3500) });
          if (!r.ok) return null;
          const d = await r.json();
          if (d && d.status === 'success' && Number.isFinite(d.lat) && Number.isFinite(d.lon)) {
            return { lat: d.lat, lon: d.lon, city: d.city || d.regionName || '', source: 'ip-api' };
          }
          return null;
        },
        async () => {
          const r = await fetch('https://ipwho.is/', { signal: AbortSignal.timeout(3500) });
          if (!r.ok) return null;
          const d = await r.json();
          if (d && d.success && Number.isFinite(d.latitude) && Number.isFinite(d.longitude)) {
            return { lat: d.latitude, lon: d.longitude, city: d.city || '', source: 'ipwho' };
          }
          return null;
        },
        async () => {
          const r = await fetch('https://ipinfo.io/json', { signal: AbortSignal.timeout(3500) });
          if (!r.ok) return null;
          const d = await r.json();
          if (d && typeof d.loc === 'string') {
            const [latS, lonS] = d.loc.split(',');
            const lat = parseFloat(latS);
            const lon = parseFloat(lonS);
            if (Number.isFinite(lat) && Number.isFinite(lon)) {
              return { lat, lon, city: d.city || '', source: 'ipinfo' };
            }
          }
          return null;
        }
      ];
      for (const fn of providers) {
        try {
          const found = await fn();
          if (found) return sendJson(res, 200, found);
        } catch {}
      }
      return sendJson(res, 502, { error: 'Network locate unavailable' });
    }

    // Yandex HTTP Geocoder proxy (key 5750c192...) with automatic Nominatim fallback
    if (pathname === '/api/geocode' && method === 'GET') {
      const lat = parsedUrl.searchParams.get('lat');
      const lon = parsedUrl.searchParams.get('lon');
      const q = (parsedUrl.searchParams.get('q') || '').trim();
      const lang = parsedUrl.searchParams.get('lang') || 'ru';
      const yLang = lang === 'en' ? 'en_US' : lang === 'kk' ? 'ru_RU' : 'ru_RU';

      if (lat && lon) {
        try {
          const yUrl = `https://geocode-maps.yandex.ru/1.x/?apikey=${encodeURIComponent(YANDEX_GEOCODER_KEY)}&geocode=${encodeURIComponent(lon + ',' + lat)}&format=json&results=1&lang=${yLang}`;
          const yr = await fetch(yUrl, { signal: AbortSignal.timeout(3500) });
          if (yr.ok) {
            const yd = await yr.json();
            const member = yd?.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject;
            if (member) {
              return sendJson(res, 200, {
                source: 'yandex',
                title: member.name || member.metaDataProperty?.GeocoderMetaData?.text || 'Алматы',
                sub: member.description || member.metaDataProperty?.GeocoderMetaData?.text || 'Алматы'
              });
            }
          }
        } catch {}
        try {
          const nUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&zoom=18&addressdetails=1&accept-language=${encodeURIComponent(lang)}`;
          const nr = await fetch(nUrl, { headers: { 'User-Agent': 'jedel-gis/1.0' }, signal: AbortSignal.timeout(4000) });
          if (nr.ok) {
            const d = await nr.json();
            const addr = d.address || {};
            const title = d.name || addr.amenity || addr.building || addr.shop || (addr.road ? `${addr.road}${addr.house_number ? ' ' + addr.house_number : ''}` : 'Алматы');
            const sub = [addr.road, addr.house_number, addr.suburb].filter(Boolean).join(', ') || (d.display_name || '').split(',').slice(0, 2).join(',');
            return sendJson(res, 200, { source: 'osm', title, sub });
          }
        } catch {}
        return sendJson(res, 404, { error: 'Not found' });
      }

      if (q.length >= 2) {
        try {
          const yUrl = `https://geocode-maps.yandex.ru/1.x/?apikey=${encodeURIComponent(YANDEX_GEOCODER_KEY)}&geocode=${encodeURIComponent('Алматы, ' + q)}&format=json&results=5&lang=${yLang}`;
          const yr = await fetch(yUrl, { signal: AbortSignal.timeout(3500) });
          if (yr.ok) {
            const yd = await yr.json();
            const members = yd?.response?.GeoObjectCollection?.featureMember || [];
            const items = members.map((m, i) => {
              const g = m.GeoObject;
              const [glon, glat] = (g?.Point?.pos || '0 0').split(' ').map(Number);
              return {
                id: `yg_${i}`,
                lat: glat,
                lon: glon,
                title: g.name || q,
                sub: g.description || 'Алматы',
                source: 'yandex'
              };
            }).filter((x) => Number.isFinite(x.lat) && Number.isFinite(x.lon));
            if (items.length > 0) return sendJson(res, 200, { source: 'yandex', items });
          }
        } catch {}
        try {
          const nUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&bounded=1&viewbox=76.55,43.38,77.12,43.12&limit=5&q=${encodeURIComponent(q)}`;
          const nr = await fetch(nUrl, { headers: { 'User-Agent': 'jedel-gis/1.0' }, signal: AbortSignal.timeout(4000) });
          if (nr.ok) {
            const rows = await nr.json();
            const items = rows.map((r, i) => ({
              id: `nom_${i}`,
              lat: parseFloat(r.lat),
              lon: parseFloat(r.lon),
              title: r.name || r.display_name.split(',')[0],
              sub: r.display_name.split(',').slice(1, 3).join(',').trim(),
              source: 'osm'
            }));
            return sendJson(res, 200, { source: 'osm', items });
          }
        } catch {}
        return sendJson(res, 200, { source: 'none', items: [] });
      }
      return sendJson(res, 400, { error: 'Provide q or lat/lon' });
    }

    return sendJson(res, 404, { error: 'API endpoint not found' });
  } catch (err) {
    return sendJson(res, err.status || 500, { error: err.message || 'Internal error' });
  }
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://${HOST}:${PORT}`);
  if (parsedUrl.pathname.startsWith('/api/')) {
    handleApi(req, res, parsedUrl);
    return;
  }

  const cleanUrl = parsedUrl.pathname;
  const relPath = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
  if (!ALLOWED_STATIC.has(relPath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  const fullPath = path.resolve(ROOT, relPath);
  const relCheck = path.relative(ROOT, fullPath);
  if (relCheck.startsWith('..') || path.isAbsolute(relCheck)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Jedel GIS + SQLite server listening on http://${HOST}:${PORT}`);
});
