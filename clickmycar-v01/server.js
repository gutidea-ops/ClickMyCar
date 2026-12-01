// Zero-dependency server (Node 18+). API keys stay here, never in the browser.
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const { E, lookupDvla, lookupMot } = require('./lib');
const fuel = require('./fuel');
const PORT = E.PORT || 3000;
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webmanifest': 'application/manifest+json', '.json': 'application/json',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};
const os = require('os');
// Addresses a phone on the same Wi-Fi can use to reach this computer
const phoneLinks = () => Object.values(os.networkInterfaces()).flat()
  .filter(i => i && (i.family === 'IPv4' || i.family === 4) && !i.internal)
  .map(i => 'http://' + i.address + ':' + PORT);

// --- Visitors see short messages only. The full reason goes to the server log (Render > Logs). ---
// Set DEBUG_ERRORS=1 to show full details in the page while you are fixing a setup problem.
const DEBUG = E.DEBUG_ERRORS === '1';
const safe = (name, r) => {
  if (r.ok) return r;
  console.error('[' + name + ' lookup failed]', r.status || '', JSON.stringify(r.error));
  if (DEBUG) return r;
  const msg = r.status === 404 ? 'No record found for this registration.'
    : r.status === 400 ? 'That registration number looks invalid.'
    : r.status === 429 ? 'Too many requests right now. Please try again shortly.'
    : 'This lookup is unavailable right now. Please try again later.';
  return { ok: false, status: r.status, error: msg };
};

// --- Check the settings at start-up (never prints the values themselves) ---
(() => {
  const problems = [];
  ['MOT_CLIENT_ID', 'MOT_CLIENT_SECRET', 'MOT_API_KEY', 'MOT_TOKEN_URL', 'DVLA_API_KEY']
    .forEach(k => { if (!E[k]) problems.push(k + ' is missing'); });
  if (E.MOT_TOKEN_URL && !/^https:\/\//.test(E.MOT_TOKEN_URL))
    problems.push('MOT_TOKEN_URL is not a web address. It should start with https://login.microsoftonline.com/ (copy the "Token URL" from the DVSA email)');
  if (E.MOT_CLIENT_ID && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(E.MOT_CLIENT_ID))
    problems.push('MOT_CLIENT_ID does not look like a client ID (it should look like xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)');
  if (problems.length) console.warn('\n  SETUP PROBLEMS:\n   - ' + problems.join('\n   - ') + '\n');
})();

// --- Protect your API quota ---
// Each visitor (by IP) gets RATE_LIMIT lookups per 10 minutes (default 20). Set RATE_LIMIT=0 to switch off.
const LIMIT = E.RATE_LIMIT === undefined ? 20 : Number(E.RATE_LIMIT), WINDOW = 10 * 60 * 1000;
const hits = new Map();   // ip -> [timestamps]
const cache = new Map();  // reg -> { at, body }  (same reg looked up again within 10 minutes costs no API calls)
const clientIp = req => {
  // Behind a host's proxy (Render etc.) the last X-Forwarded-For entry is the one the proxy added
  const xff = String(req.headers['x-forwarded-for'] || '').split(',').map(s => s.trim()).filter(Boolean);
  return xff.length ? xff[xff.length - 1] : req.socket.remoteAddress;
};
const limited = ip => {
  if (!LIMIT) return false;
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < WINDOW);
  if (list.length >= LIMIT) { hits.set(ip, list); return true; }
  list.push(now); hits.set(ip, list); return false;
};
setInterval(() => {
  const now = Date.now();
  for (const [ip, l] of hits) if (!l.some(t => now - t < WINDOW)) hits.delete(ip);
  for (const [k, v] of cache) if (now - v.at > WINDOW) cache.delete(k);
}, 60 * 1000).unref();

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/fuel') {
    const q = Object.fromEntries(url.searchParams);
    const r = await fuel.cheapest({ lat: q.lat, lng: q.lng, postcode: q.postcode, fuel: q.fuel, radius: q.radius });
    res.writeHead(r.ok ? 200 : r.status || 500, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(r.ok ? r.data : { error: r.error }));
  }
  const m = url.pathname.match(/^\/api\/vehicle\/([A-Za-z0-9 ]{2,8})$/);
  if (m) {
    const reg = decodeURIComponent(m[1]).replace(/\s/g, '').toUpperCase();
    const hit = cache.get(reg);
    if (hit && Date.now() - hit.at < WINDOW) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(hit.body);
    }
    if (limited(clientIp(req))) {
      res.writeHead(429, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Too many lookups from your connection. Please wait a few minutes and try again.' }));
    }
    const [dvla, mot] = await Promise.all([lookupDvla(reg), lookupMot(reg)]);
    const body = JSON.stringify({ reg, dvla: safe('DVLA', dvla), mot: safe('MOT', mot) });
    if (dvla.ok || mot.ok) cache.set(reg, { at: Date.now(), body }); // don't cache total failures
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(body);
  }
  const rel = url.pathname === '/' ? 'index.html' : path.normalize(url.pathname).replace(/^([\/\\]|\.\.[\/\\])+/, '');
  fs.readFile(path.join(__dirname, 'public', rel), (err, buf) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(rel)] || 'application/octet-stream' });
    res.end(buf);
  });
}).listen(PORT, () => {
  fuel.start();
  const link = 'http://localhost:' + PORT;
  const phone = phoneLinks();
  console.log('\n  ClickMyCar v03 is running at ' + link +
    (phone.length ? '\n  On your phone (same Wi-Fi): ' + phone.join('   or   ') : '') +
    '\n  (type DEMO as the reg to see sample data)\n  Press Ctrl+C to stop.\n');
  if (!process.env.NO_OPEN) {
    const cmd = process.platform === 'win32' ? 'start ""' : process.platform === 'darwin' ? 'open' : 'xdg-open';
    exec(cmd + ' ' + link, () => {});
  }
});
