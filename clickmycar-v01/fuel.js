// Cheapest fuel near you: UK government Fuel Finder data (Open Government Licence).
// Needs FUEL_CLIENT_ID and FUEL_CLIENT_SECRET from https://www.developer.fuel-finder.service.gov.uk
// (sign in with GOV.UK One Login). Without them the feature says it is not set up; the rest of the app is unaffected.
//
// How it works: the API only gives the whole country in batches of 500 forecourts, so the server downloads
// every batch, keeps it in memory and answers "near me" questions from that copy.
//   - station details (name, brand, address, location): refreshed once a day
//   - prices: refreshed every 30 minutes (GOV.UK says prices are published within 30 minutes of a change)
// The API allows few requests per minute and one at a time, so batches are fetched one by one with a pause.
const { E } = require('./lib');

const BASE = 'https://www.fuel-finder.service.gov.uk/api/v1/';
const UA = { 'User-Agent': 'ClickMyCar/0.3 (+https://clickmycar-4.onrender.com)', Accept: 'application/json' };
const PAUSE_MS = 2200;                 // stays under 30 requests a minute
const PRICES_EVERY = 30 * 60 * 1000, STATIONS_EVERY = 24 * 60 * 60 * 1000;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const configured = () => !!(E.FUEL_CLIENT_ID && E.FUEL_CLIENT_SECRET);

let token = null, tokenExp = 0;
async function getToken() {
  if (token && Date.now() < tokenExp - 60000) return token;
  const res = await fetch(BASE + 'oauth/generate_access_token', {
    method: 'POST', headers: { ...UA, 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: E.FUEL_CLIENT_ID, client_secret: E.FUEL_CLIENT_SECRET })
  });
  const j = await res.json().catch(() => ({}));
  const d = j.data || j;
  if (!res.ok || !d.access_token) throw new Error('Fuel Finder token request failed (' + res.status + '): ' + (j.message || j.error || 'check FUEL_CLIENT_ID and FUEL_CLIENT_SECRET'));
  token = d.access_token; tokenExp = Date.now() + (d.expires_in || 3600) * 1000;
  return token;
}

// Every batch of one endpoint. The batch after the last returns 404 (or an empty list).
async function allBatches(path) {
  const out = [];
  for (let n = 1; n < 100; n++) {
    if (n > 1) await sleep(PAUSE_MS);
    const res = await fetch(BASE + path + '?batch-number=' + n, { headers: { ...UA, Authorization: 'Bearer ' + await getToken() } });
    if (res.status === 404) break;
    if (res.status === 429) { await sleep(30000); n--; continue; }
    const j = await res.json().catch(() => null);
    if (!res.ok) throw new Error('Fuel Finder ' + path + ' batch ' + n + ' failed (' + res.status + ')');
    const list = Array.isArray(j) ? j : Array.isArray(j && j.data) ? j.data : [];
    if (!list.length) break;
    out.push(...list);
  }
  return out;
}

const num = v => (v === null || v === undefined || v === '' ? NaN : Number(v));
// Prices come in pence per litre (e.g. 133.9). Anything under 10 is taken as pounds; silly values are dropped.
const pence = v => { let p = num(v); if (p > 0 && p < 10) p *= 100; return p >= 80 && p <= 400 ? Math.round(p * 10) / 10 : null; };

const state = { stations: new Map(), prices: new Map(), stationsAt: 0, pricesAt: 0, loading: null, error: null };

async function refresh() {
  if (!configured()) return;
  if (state.loading) return state.loading;
  state.loading = (async () => {
    try {
      if (Date.now() - state.stationsAt > STATIONS_EVERY) {
        const list = await allBatches('pfs');
        const m = new Map();
        for (const s of list) {
          const loc = s.location || {};
          const lat = num(loc.latitude ?? s.latitude), lng = num(loc.longitude ?? s.longitude);
          if (!s.node_id || !isFinite(lat) || !isFinite(lng) || s.permanent_closure === true) continue;
          m.set(s.node_id, {
            id: s.node_id, name: s.trading_name || s.brand_name || 'Fuel station', brand: s.brand_name || '',
            address: [loc.address_line_1, loc.address_line_2, loc.city].filter(Boolean).join(', '),
            postcode: loc.postcode || '', lat, lng,
            closed: s.temporary_closure === true, motorway: s.is_motorway_service_station === true,
            supermarket: s.is_supermarket_service_station === true
          });
        }
        if (m.size) { state.stations = m; state.stationsAt = Date.now(); }
        await sleep(PAUSE_MS);
      }
      const list = await allBatches('pfs/fuel-prices');
      const m = new Map();
      for (const s of list) {
        const p = {};
        for (const f of s.fuel_prices || []) {
          const v = pence(f.price);
          if (v != null && f.fuel_type) p[String(f.fuel_type).toUpperCase()] = { price: v, updated: f.price_last_updated || f.price_change_effective_timestamp || null };
        }
        if (s.node_id) m.set(s.node_id, p);
      }
      if (m.size) { state.prices = m; state.pricesAt = Date.now(); }
      state.error = null;
      console.log('[Fuel Finder] loaded ' + state.stations.size + ' stations, ' + state.prices.size + ' with prices');
    } catch (e) {
      state.error = e.message;
      console.error('[Fuel Finder failed]', e.message);
    } finally { state.loading = null; }
  })();
  return state.loading;
}

// Keep the data fresh in the background once the server is running
function start() {
  if (!configured()) { console.log('  Fuel prices: not set up (add FUEL_CLIENT_ID and FUEL_CLIENT_SECRET to switch on "Cheapest fuel near you")'); return; }
  refresh();
  setInterval(() => { if (Date.now() - state.pricesAt > PRICES_EVERY - 60000) refresh(); }, 5 * 60 * 1000).unref();
}

// Postcode -> location, using the free postcodes.io service (no key). Cached.
const pcCache = new Map();
async function postcodeToLatLng(pc) {
  const key = pc.replace(/\s/g, '').toUpperCase();
  if (pcCache.has(key)) return pcCache.get(key);
  const res = await fetch('https://api.postcodes.io/postcodes/' + encodeURIComponent(key), { headers: UA });
  const j = await res.json().catch(() => ({}));
  const r = res.ok && j.result ? { lat: j.result.latitude, lng: j.result.longitude } : null;
  if (r && r.lat != null) { pcCache.set(key, r); return r; }
  return null;
}

const miles = (a, b) => {
  const R = 3958.8, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

const FUELS = { E10: 'Unleaded (E10)', E5: 'Super unleaded (E5)', B7_STANDARD: 'Diesel', B7_PREMIUM: 'Premium diesel' };

// { lat, lng } or { postcode }, fuel code, radius in miles -> up to `limit` cheapest stations
async function cheapest({ lat, lng, postcode, fuel = 'E10', radius = 5, limit = 10 }) {
  if (!configured()) return { ok: false, status: 503, error: 'Fuel prices are not set up on this server yet.' };
  fuel = String(fuel).toUpperCase();
  if (!FUELS[fuel]) return { ok: false, status: 400, error: 'Unknown fuel type.' };
  radius = Math.min(Math.max(Number(radius) || 5, 1), 25);
  let here = isFinite(num(lat)) && isFinite(num(lng)) ? { lat: num(lat), lng: num(lng) } : null;
  if (!here && postcode) {
    try { here = await postcodeToLatLng(postcode); } catch { here = null; }
    if (!here) return { ok: false, status: 400, error: 'That postcode was not found.' };
  }
  if (!here) return { ok: false, status: 400, error: 'Enter a postcode or use your location.' };
  if (!state.pricesAt) {
    refresh();
    return { ok: false, status: 503, error: 'Fuel prices are still loading. Please try again in a minute or two.' };
  }
  const list = [];
  for (const s of state.stations.values()) {
    if (s.closed) continue;
    const p = (state.prices.get(s.id) || {})[fuel];
    if (!p) continue;
    const d = miles(here, s);
    if (d <= radius) list.push({ ...s, price: p.price, updated: p.updated, miles: Math.round(d * 10) / 10 });
  }
  list.sort((a, b) => a.price - b.price || a.miles - b.miles);
  return { ok: true, data: { fuel, fuelName: FUELS[fuel], radius, near: here, pricesAt: new Date(state.pricesAt).toISOString(), count: list.length, stations: list.slice(0, limit) } };
}

module.exports = { start, cheapest, configured, FUELS };
