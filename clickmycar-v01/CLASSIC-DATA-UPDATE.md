# Monthly update of classic car auction data

The classic value page (`public/classic.html`) reads `public/classic-data.js`.
That file holds one block per auction sale. UK auction houses only.

## Sources (results pages)

| House | Results list | Price basis | `fees` value |
|---|---|---|---|
| Anglia Car Auctions | https://angliacarauctions.co.uk/results/Classic | includes buyer's premium ("Result inc Premium") | `inc` |
| Mathewsons | https://www.mathewsons.co.uk/auction-results | "Sold for" as shown, may exclude fees | `sold` |
| Morris Leslie | https://auction.morrisleslie.com/classic-auction-results | includes buyer's fees ("Total Due") | `inc` |

## Steps

1. Open each results list above with WebFetch and note every sale.
2. A sale is already in the data if its results URL is already in `classic-data.js`
   (search the file for the URL, or for the `au=` number for Mathewsons). Skip those.
   Only add sales that have finished and show sold prices.
3. For each new sale, read every page of lots:
   - **Mathewsons**: the sale page is `.../auction/details/<slug>?au=<id>`; further pages are
     `.../<slug>/?au=<id>&pn=2&g=1`, `pn=3` and so on (usually 8 pages for a main sale, 1 for a
     timed sale). Their site rate-limits: fetch ONE page at a time, never in parallel. Each next-page
     URL can only be fetched after it has appeared in a previous result, so read pages in order.
   - **Anglia**: one long page sorted A–Z by make. It is longer than one WebFetch read, so fetch it
     again with `offset` (e.g. 99000) to get the rest. The newest sale may only be reachable through
     the `/auctions/<id>-<date>` link on the results list; ask for lots on both days of the sale.
   - **Morris Leslie**: one page per sale.
   Ask WebFetch to return lots inside one code block as `lot|title|price`, sold vehicles only.
4. Keep vehicles only (cars, vans, lorries, motorbikes, scooters, tractors). Leave out unsold or
   withdrawn lots, lots marked sold with no price, automobilia, signs, number plates, parts,
   trailers, caravans, boats, bicycles, toys, and lots of two or more vehicles sold together.
5. Add each new sale as a new block at the top of `CLASSIC_SALES`, in this exact format:

   ```js
   {house:'Mathewsons',fees:'sold',sale:'2026-12',name:'December 2026 Classic Vehicles',url:'<results URL>',lots:`
   12|1972|MG B GT|8100
   `},
   ```
   - `sale` is `YYYY-MM` of the sale date. If that key is already used by another sale, add a
     letter (`2026-12b`, `2026-12c`).
   - Each lot line is `lot|year|title|price`: year blank if not given or impossible; title in
     normal case (e.g. "Triumph TR6", keep model codes like MG, BMW, GT, TR6 in capitals); price
     a plain number in £ (decimals allowed), no symbols or commas.
   - If a price looks like an obvious error on the auction page, add `|x` at the end of the line
     so it is shown but not counted.
6. Check the file still loads and every line is valid:
   ```
   node -e "eval(require('fs').readFileSync('public/classic-data.js','utf8').replace('const CLASSIC_SALES','global.C'));let n=0;C.forEach(s=>s.lots.trim().split('\n').forEach(l=>{const p=l.split('|');n++;if(p.length<4||isNaN(+p[3]))console.log('BAD',s.name,l)}));console.log(C.length,'sales',n,'lots')"
   ```
   (run from `clickmycar-v01/`). Fix any BAD line.
7. In `public/sw.js`, bump the number at the end of the cache name (e.g. `clickmycar-v03-16` →
   `clickmycar-v03-17`) so phones pick up the new data.
8. Commit to `main` with a message listing the sales added, and push. Render redeploys from `main`.
   If nothing new was found, change nothing and do not commit.
