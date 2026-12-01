# ClickMyCar v01

## Quickest test (30 seconds, no keys needed)
Open `public/index.html` in your browser, type **DEMO** and press Check. That shows the full layout with sample data.

## Real lookups on your computer
1. Install Node 18+ from https://nodejs.org (one-off, accept the defaults).
2. Double-click **start.bat** (Windows) or **start.command** (Mac). Your browser opens at http://localhost:3000.
   (Or in a terminal: `node server.js`)
3. Enter a real reg.

## Share with friends for testing (free, about 2 minutes)
This gives you a public `https://` link that works on any phone or computer, anywhere.
1. Make sure your keys are in `.env` (copy `.env.example` to `.env` and fill it in).
2. One-off: install the free **cloudflared** tool.
   - Windows: open Command Prompt and run `winget install --id Cloudflare.cloudflared`
   - Mac: `brew install cloudflared` (or download it from Cloudflare's website)
3. Double-click **share.bat** (Windows) or **share.command** (Mac). (Or in a terminal: `node share.js`)
4. After a few seconds the window prints a link like
   `https://some-words-here.trycloudflare.com/?code=1a2b3c4d`. Send that whole link to your friends.

Good to know:
- The link only works while that window is open and your computer is awake. Close it to stop sharing.
- Each run gives a new link. To keep the same code, put `ACCESS_CODE=yourcode` in `.env`.
- The `?code=` part is what lets people do real lookups, so only people you send it to can use your API quota. Their browser remembers it, so they only need to open the full link once. Without it, the page still opens and **DEMO** still works.
- Every check has its own link (e.g. `.../?reg=AB12CDE`) and a **Share this check** button, handy for "look at this one". Those links don't contain the code, so they only do real lookups for people who already opened your full link.
- Want a link that stays up when your computer is off? Use Render (below); you can pick its free plan for testing, and set `ACCESS_CODE` there too.

## On your Android phone
ClickMyCar is built for phones: big tap targets, MOT history that stacks neatly, light and dark mode.

**Quick test over your home Wi-Fi**
1. Start ClickMyCar on your computer (start.bat or start.command).
2. The window prints a line like `On your phone (same Wi-Fi): http://192.168.1.20:3000`. Type that address into Chrome on your phone.
3. If it does not load, make sure the phone is on the same Wi-Fi as the computer (not a guest network). On Windows, click **Allow** when it asks whether Node.js may use private networks.

**Put it on the home screen like an app**
This needs a secure `https://` link, which you get from the share link above or once the site is live (see below). Open the link in Chrome, tap the **⋮** menu, then **Install app** (or **Add to Home screen**). ClickMyCar then opens full screen with its own icon. On the plain Wi-Fi address you can still use Add to Home screen as a shortcut.

## Test your keys without the UI
`node check.js AB12CDE` prints a clear ✓/✗ for each key and each API.

## Put it live on Render (free for testing, or about $7/month always on)
1. **Regenerate your API keys** with DVSA and DVLA first, so the live site uses new ones.
2. Create a free account at github.com and a **private** repository. Upload everything in this folder **except `.env`** (it is already in `.gitignore`; if you use the website upload, just don't drag `.env` in).
3. Create an account at render.com, then **New > Blueprint**, connect your GitHub and pick the repo. Render reads `render.yaml`.
4. Render asks for the secret values. Paste the values from your new keys (same names as in `.env.example`). Set `ACCESS_CODE` to any word if you want the site private to people you send `https://your-site.onrender.com/?code=thatword` to; leave it empty for a fully public site.
5. For a free test site, change `plan: starter` to `plan: free` in `render.yaml` first (it sleeps when nobody uses it, so the first visit takes about a minute).
6. Click **Apply**. After a minute or two you get a `onrender.com` link. That is your live site.
7. Optional: in Render, **Settings > Custom Domains** to use your own domain (e.g. clickmycar.co.uk). HTTPS is free and automatic.

Updating later: change files in GitHub and Render redeploys by itself.

## Protecting your API quota
`server.js` limits each visitor to 20 lookups per 10 minutes and remembers each reg for 10 minutes, so repeat checks cost no API calls. Change the limit with the `RATE_LIMIT` setting (0 turns it off).

## Road tax rates
All rates are in `public/tax.js`. Update the numbers there every April (source: https://www.gov.uk/vehicle-tax-rate-tables).

Keys live in `.env` (never commit it). On a host, set the same values as environment variables.
