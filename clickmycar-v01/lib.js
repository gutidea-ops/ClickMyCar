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

module.exports = { E, lookupDvla, lookupMot };
