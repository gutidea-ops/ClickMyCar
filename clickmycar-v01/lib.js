// Shared config + API calls (used by server.js and check.js)
const fs = require('fs'), path = require('path');
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/).forEach(line => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch {}
const E = process.env;
const DVLA_URL = E.DVLA_BASE_URL || 'https://driver-vehicle-licensing.api.gov.uk/vehicle-enquiry/v1/vehicles';
const MOT_URL = 'https://history.mot.api.gov.uk/v1/trade/vehicles/registration/';

let token = null, tokenExp = 0;
async function getMotToken() {
  if (token && Date.now() < tokenExp - 60000) return token;
  const res = await fetch(E.MOT_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: E.MOT_CLIENT_ID, client_secret: E.MOT_CLIENT_SECRET,
      scope: E.MOT_SCOPE || 'https://tapi.dvsa.gov.uk/.default'
    })
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error('MOT token request failed (' + res.status + '): ' + (j.error_description || j.error || 'check client ID/secret in .env'));
  token = j.access_token; tokenExp = Date.now() + (j.expires_in || 3600) * 1000;
  return token;
}

async function lookupDvla(reg) {
  if (!E.DVLA_API_KEY) return { ok: false, error: 'DVLA_API_KEY missing in .env' };
  try {
    const res = await fetch(DVLA_URL, {
      method: 'POST',
      headers: { 'x-api-key': E.DVLA_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ registrationNumber: reg })
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true, data } : { ok: false, status: res.status, error: data.errors || data };
  } catch (e) { return { ok: false, error: e.message }; }
}

async function lookupMot(reg) {
  if (!E.MOT_API_KEY) return { ok: false, error: 'MOT_API_KEY missing in .env' };
  try {
    const res = await fetch(MOT_URL + encodeURIComponent(reg), {
      headers: { Accept: 'application/json', Authorization: 'Bearer ' + await getMotToken(), 'X-API-Key': E.MOT_API_KEY }
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true, data } : { ok: false, status: res.status, error: data };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ---- eBay Browse API: cars for sale on ebay.co.uk (free; needs EBAY_CLIENT_ID + EBAY_CLIENT_SECRET) ----
const EBAY = E.EBAY_ENV === 'sandbox' ? 'https://api.sandbox.ebay.com' : 'https://api.ebay.com';
let ebayTok = null, ebayExp = 0;
async function ebayToken() {
  if (ebayTok && Date.now() < ebayExp - 60000) return ebayTok;
  const res = await fetch(EBAY + '/identity/v1/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: 'Basic ' + Buffer.from(E.EBAY_CLIENT_ID + ':' + E.EBAY_CLIENT_SECRET).toString('base64') },
    body: new URLSearchParams({ grant_type: 'client_credentials', scope: 'https://api.ebay.com/oauth/api_scope' })
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error('eBay token request failed (' + res.status + '): ' + (j.error_description || j.error || 'check EBAY_CLIENT_ID / EBAY_CLIENT_SECRET'));
  ebayTok = j.access_token; ebayExp = Date.now() + (j.expires_in || 7200) * 1000;
  return ebayTok;
}

// c = { make, model, yFrom, yTo, pMin, pMax, sort }  sort: best | price | newest
async function searchEbayCars(c, want = 3) {
  if (!E.EBAY_CLIENT_ID || !E.EBAY_CLIENT_SECRET) return { ok: false, status: 503, error: 'not_configured' };
  const yFrom = +c.yFrom || 0, yTo = +c.yTo || 0, years = yFrom || yTo;
  const kw = [c.make, c.model, yFrom && yFrom === yTo ? yFrom : ''].filter(Boolean).join(' ');
  const p = new URLSearchParams({ category_ids: '9801', limit: years ? '50' : '10' });   // 9801 = Cars (ebay.co.uk)
  if (kw) p.set('q', kw);
  const f = ['buyingOptions:{FIXED_PRICE|AUCTION}', 'itemLocationCountry:GB'];
  if (c.pMin || c.pMax) f.push('price:[' + (c.pMin || '') + '..' + (c.pMax || '') + ']', 'priceCurrency:GBP');
  p.set('filter', f.join(','));
  if (c.sort === 'price') p.set('sort', 'price'); else if (c.sort === 'newest') p.set('sort', 'newlyListed');
  try {
    const res = await fetch(EBAY + '/buy/browse/v1/item_summary/search?' + p, {
      headers: { Authorization: 'Bearer ' + await ebayToken(), 'X-EBAY-C-MARKETPLACE-ID': 'EBAY_GB', Accept: 'application/json' }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, status: res.status, error: data.errors || data };
    let items = (data.itemSummaries || []).map(it => {
      const y = (String(it.title).match(/\b(19[5-9]\d|20[0-4]\d)\b/) || [])[1];
      return {
        title: it.title, url: it.itemWebUrl,
        price: it.price ? Number(it.price.value) : (it.currentBidPrice ? Number(it.currentBidPrice.value) : null),
        auction: (it.buyingOptions || []).includes('AUCTION') && !(it.buyingOptions || []).includes('FIXED_PRICE'),
        image: it.image && it.image.imageUrl || (it.thumbnailImages && it.thumbnailImages[0] && it.thumbnailImages[0].imageUrl) || null,
        location: [it.itemLocation && it.itemLocation.city, it.itemLocation && it.itemLocation.postalCode].filter(Boolean).join(' ') || null,
        seller: it.seller && it.seller.username || null,
        year: y ? +y : null
      };
    });
    // The year isn't a search field in the summary data, so it's read from the ad title
    if (years) items = items.filter(i => i.year && (!yFrom || i.year >= yFrom) && (!yTo || i.year <= yTo));
    const q = new URLSearchParams({ _sacat: '9801' }); if (kw) q.set('_nkw', kw);
    if (c.pMin) q.set('_udlo', c.pMin); if (c.pMax) q.set('_udhi', c.pMax);
    return { ok: true, total: data.total || 0, items: items.slice(0, want), more: 'https://www.ebay.co.uk/sch/i.html?' + q };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ---- MarketCheck UK: licensed dealer stock (the kind on Autotrader / Cazoo). Needs MARKETCHECK_API_KEY ----
// c = { make, model, yFrom, yTo, pMin, pMax, miles, pc, sort }
async function searchDealerCars(c, want = 3) {
  if (!E.MARKETCHECK_API_KEY) return { ok: false, status: 503, error: 'not_configured' };
  const p = new URLSearchParams({ api_key: E.MARKETCHECK_API_KEY, rows: String(want) });
  if (c.make) p.set('make', c.make);
  if (c.model) p.set('model', c.model);
  if (c.yFrom || c.yTo) p.set('year_range', (c.yFrom || '1950') + '-' + (c.yTo || new Date().getFullYear() + 1));
  if (c.pMin || c.pMax) p.set('price_range', (c.pMin || '0') + '-' + (c.pMax || '10000000'));
  if (c.miles) p.set('miles_range', '0-' + c.miles);
  if (c.pc) { p.set('postal_code', c.pc); p.set('radius', '100'); }
  if (c.sort === 'price') { p.set('sort_by', 'price'); p.set('sort_order', 'asc'); }
  else if (c.sort === 'newest') { p.set('sort_by', 'first_seen'); p.set('sort_order', 'desc'); }
  else if (c.pc) { p.set('sort_by', 'dist'); p.set('sort_order', 'asc'); }
  try {
    const res = await fetch('https://api.marketcheck.com/v2/search/car/uk/active?' + p, { headers: { Accept: 'application/json' } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, status: res.status, error: data.message || data };
    const items = (data.listings || []).map(l => {
      const b = l.build || {}, d = l.dealer || {}, m = l.media || {};
      return {
        title: l.heading || [b.year, b.make, b.model].filter(Boolean).join(' '),
        url: l.vdp_url, price: l.price != null ? Number(l.price) : null,
        miles: l.miles != null ? Number(l.miles) : null, year: b.year || null,
        image: (m.photo_links_cached && m.photo_links_cached[0]) || (m.photo_links && m.photo_links[0]) || null,
        location: [d.name, d.city].filter(Boolean).join(', ') || null
      };
    }).filter(i => i.url);
    return { ok: true, total: data.num_found || 0, items: items.slice(0, want) };
  } catch (e) { return { ok: false, error: e.message }; }
}

module.exports = { E, lookupDvla, lookupMot, searchEbayCars, searchDealerCars };
