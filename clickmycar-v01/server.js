// Zero-dependency server (Node 18+). API keys stay here, never in the browser.
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const { E, lookupDvla, lookupMot } = require('./lib');
const PORT = E.PORT || 3000;
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webmanifest': 'application/manifest+json', '.json': 'application/json',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};
const os = require('os'), crypto = require('crypto');

// --- Private test link ---
// If ACCESS_CODE is set, real lookups only work for people who opened the link with ?code=ACCESS_CODE once
// (the browser then remembers it in a cookie). The page and the DEMO still open for anyone.
const CODE = String(E.ACCESS_CODE || '').trim();
const sameCode = v => {
  const a = Buffer.from(String(v || '')), b = Buffer.from(CODE);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};
const cookieCode = req => {
  const m = String(req.headers.cookie || '').match(/(?:^|;\s*)cmc_code=([^;]*)/);
  return m ? decodeURIComponent(m[1]) : '';
};
const allowed = req => !CODE || sameCode(cookieCode(req)) || sameCode(req.headers['x-access-code']);
// Addresses a phone on the same Wi-Fi can use to reach this computer
const phoneLinks = () => Object.values(os.networkInterfaces()).flat()
  .filter(i => i && (i.family === 'IPv4' || i.family === 4) && !i.internal)
  .map(i => 'http://' + i.address + ':' + PORT);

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
  const m = url.pathname.match(/^\/api\/vehicle\/([A-Za-z0-9 ]{2,8})$/);
  if (m) {
    if (!allowed(req)) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'This is a private test version. Open the full link you were sent (it ends in ?code=...) and try again. DEMO works without it.' }));
    }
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
    const body = JSON.stringify({ reg, dvla, mot });
    if (dvla.ok || mot.ok) cache.set(reg, { at: Date.now(), body }); // don't cache total failures
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(body);
  }
  // Opening the shared link (?code=...) remembers the code in this browser for a year
  const headers = {};
  if (CODE && sameCode(url.searchParams.get('code'))) {
    const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
    headers['Set-Cookie'] = 'cmc_code=' + encodeURIComponent(CODE) + '; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax' + secure;
  }
  const rel = url.pathname === '/' ? 'index.html' : path.normalize(url.pathname).replace(/^([\/\\]|\.\.[\/\\])+/, '');
  fs.readFile(path.join(__dirname, 'public', rel), (err, buf) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { ...headers, 'Content-Type': types[path.extname(rel)] || 'application/octet-stream' });
    res.end(buf);
  });
}).listen(PORT, () => {
  if (process.send) process.send({ ready: true, port: PORT }); // tells share.js the server is up
  const link = 'http://localhost:' + PORT;
  const phone = phoneLinks();
  console.log('\n  ClickMyCar v01 is running at ' + link +
    (phone.length ? '\n  On your phone (same Wi-Fi): ' + phone.join('   or   ') : '') +
    (CODE ? '\n  Access code is on: share links must end in ?code=' + CODE : '') +
    '\n  (type DEMO as the reg to see sample data)\n  Press Ctrl+C to stop.\n');
  if (!process.env.NO_OPEN) {
    const cmd = process.platform === 'win32' ? 'start ""' : process.platform === 'darwin' ? 'open' : 'xdg-open';
    exec(cmd + ' ' + link, () => {});
  }
});
