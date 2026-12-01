# ClickMyCar v03

## Quickest test (30 seconds, no keys needed)
Open `public/index.html` in your browser, type **DEMO** and press Check. That shows the full layout with sample data.

## Real lookups on your computer
1. Install Node 18+ from https://nodejs.org (one-off, accept the defaults).
2. Double-click **start.bat** (Windows) or **start.command** (Mac). Your browser opens at http://localhost:3000.
   (Or in a terminal: `node server.js`)
3. Enter a real reg.

## On your Android phone
ClickMyCar is built for phones: big tap targets, MOT history that stacks neatly, light and dark mode.

**Quick test over your home Wi-Fi**
1. Start ClickMyCar on your computer (start.bat or start.command).
2. The window prints a line like `On your phone (same Wi-Fi): http://192.168.1.20:3000`. Type that address into Chrome on your phone.
3. If it does not load, make sure the phone is on the same Wi-Fi as the computer (not a guest network). On Windows, click **Allow** when it asks whether Node.js may use private networks.

**Put it on the home screen like an app**
This needs a secure `https://` link, which you get from a tunnel link or once the site is live (see below). Open the link in Chrome, tap the **⋮** menu, then **Install app** (or **Add to Home screen**). ClickMyCar then opens full screen with its own icon. On the plain Wi-Fi address you can still use Add to Home screen as a shortcut.

## Test your keys without the UI
`node check.js AB12CDE` prints a clear ✓/✗ for each key and each API.

## Put it live on Render (about $7/month, runs itself)
1. **Regenerate your API keys** with DVSA and DVLA first, so the live site uses new ones.
2. Create a free account at github.com and a **private** repository. Upload everything in this folder **except `.env`** (it is already in `.gitignore`; if you use the website upload, just don't drag `.env` in).
3. Create an account at render.com, then **New > Blueprint**, connect your GitHub and pick the repo. Render reads `render.yaml`.
4. Render asks for the secret values. Paste the values from your new keys (same names as in `.env.example`).
5. Click **Apply**. After a minute or two you get a `onrender.com` link. That is your live site.
6. Optional: in Render, **Settings > Custom Domains** to use your own domain (e.g. clickmycar.co.uk). HTTPS is free and automatic.

Updating later: change files in GitHub and Render redeploys by itself.

## Protecting your API quota
`server.js` limits each visitor to 20 lookups per 10 minutes and remembers each reg for 10 minutes, so repeat checks cost no API calls. Change the limit with the `RATE_LIMIT` setting (0 turns it off).

## If a lookup fails on the live site
Visitors only see a short message. The full reason is in the Render **Logs** tab: look for lines starting `[DVLA lookup failed]` or `[MOT lookup failed]`, and for a `SETUP PROBLEMS` block at the top, which names any setting that is missing or pasted into the wrong box (it never prints the values). To see full details on the page while you fix something, add the setting `DEBUG_ERRORS` = `1`, and remove it afterwards.

## Road tax rates
All rates are in `public/tax.js`. Update the numbers there every April (source: https://www.gov.uk/vehicle-tax-rate-tables).

Keys live in `.env` (never commit it). On a host, set the same values as environment variables.

## Cheapest fuel near you (optional)

Uses the free GOV.UK Fuel Finder data. To switch it on:

1. Register at https://www.developer.fuel-finder.service.gov.uk (sign in with GOV.UK One Login) to get a client ID and client secret.
2. Add them as `FUEL_CLIENT_ID` and `FUEL_CLIENT_SECRET` (in `.env` on your PC, and in Render > Environment for the live site).

After a restart the server downloads every UK forecourt (takes a minute or two), then refreshes prices every 30 minutes.
Postcodes are turned into a location with the free postcodes.io service.
