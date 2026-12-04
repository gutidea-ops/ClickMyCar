// ClickMyCar v04: road tax (VED) calculator, including the historic vehicle tax class.
//
// RATE SETS: one per tax year, each with the date it takes effect. The app picks the newest set whose
// 'from' date has been reached (UK time), so next year's rates can be added as soon as they are
// announced and they switch on automatically on 1 April. See TAX-RATES-UPDATE.md for the yearly routine.
// Test a future date with ?taxdate=2027-04-01 in the page address.
//
// Every rate is [12-month single, 12-month Direct Debit, 12 monthly DD total, 6-month single, 6-month DD]
// (null = not available).

// Builds the five payment options from the 12-month rate, the way DVLA does:
// 12-month DD = same, monthly DD total = +5%, 6-month = 55%, 6-month DD = 52.5%. sixMonth=false where GOV.UK says N/A.
const r2 = x => Math.round(x * 100 + 1e-6) / 100;
const ved = (y, sixMonth = true) => [y, y, r2(y * 1.05), sixMonth ? r2(y * 0.55) : null, sixMonth ? r2(y * 0.525) : null];

const RATE_SETS = [
  {
    from: '2026-04-01', label: '2026–27',
    note: 'checked 1 Dec 2026 from the GOV.UK vehicle tax rate tables',
    source: 'https://www.gov.uk/vehicle-tax-rate-tables',
    // Historic vehicle tax class: rolling 40 years (built before 1 January 40 years before this 1 April;
    // if build date unknown, first registered before 8 January). Checked on gov.uk/historic-vehicles, 4 Dec 2026.
    // If the government ever freezes the rolling date, set fixedCutoff: YYYY (built before 1 Jan YYYY) instead.
    historic: { years: 40 },
    // Imports: taxed on the date first registered anywhere in the world (not the UK date). Checked 4 Dec 2026.
    imports: { useFirstRegistrationAnywhere: true },
    rates: {
      // Cars first registered on or after 1 April 2017
      cars2017: {
        standard: [200, 200, 210, 110, 105],            // second payment onwards
        expensive: [640, 640, 672, 352, 336],           // list price over £40,000 (£50,000 electric), 5 years from 2nd payment
        // First-year rate by CO2: [max g/km, petrol / RDE2 diesel / alt fuel / electric, other diesel]
        firstYear: [
          [0, 10, 10], [50, 115, 135], [75, 135, 280], [90, 280, 365], [100, 365, 405],
          [110, 405, 455], [130, 455, 560], [150, 560, 1410], [170, 1410, 2270],
          [190, 2270, 3420], [225, 3420, 4850], [255, 4850, 5690], [Infinity, 5690, 5690]
        ]
      },
    
      // Cars first registered 1 March 2001 - 31 March 2017, by CO2 band: [band, label, max g/km, rate]
      cars2001: [
        ['A', 'up to 100 g/km', 100, [20, 20, 21, null, null]],
        ['B', '101-110 g/km', 110, [20, 20, 21, null, null]],
        ['C', '111-120 g/km', 120, [35, 35, 36.75, null, null]],
        ['D', '121-130 g/km', 130, [170, 170, 178.5, 93.5, 89.25]],
        ['E', '131-140 g/km', 140, [200, 200, 210, 110, 105]],
        ['F', '141-150 g/km', 150, [225, 225, 236.25, 123.75, 118.13]],
        ['G', '151-165 g/km', 165, [275, 275, 288.75, 151.25, 144.38]],
        ['H', '166-175 g/km', 175, [325, 325, 341.25, 178.75, 170.63]],
        ['I', '176-185 g/km', 185, [360, 360, 378, 198, 189]],
        ['J', '186-200 g/km', 200, [410, 410, 430.5, 225.5, 215.25]],
        ['K', '201-225 g/km', 225, [445, 445, 467.25, 244.75, 233.63]],
        ['L', '226-255 g/km', 255, [760, 760, 798, 418, 399]],
        ['M', 'over 255 g/km', Infinity, [790, 790, 829.5, 434.5, 414.75]]
      ],
    
      // Cars and light goods vehicles before 1 March 2001 (and motorhomes up to 3,500kg): by engine size
      engine: { upTo1549: [230, 230, 241.5, 126.5, 120.75], over1549: [375, 375, 393.75, 206.25, 196.88] },
    
      // Light goods vehicles (vans up to 3,500kg) registered on or after 1 March 2001
      lgv: { standard: [360, 360, 378, 198, 189], euro: [140, 140, 147, 77, 73.5] },
    
      // Motorcycles (with or without sidecar), by engine size
      motorcycle: {
        zero: [27, 27, 28.35, null, null],
        upTo150: [27, 27, 28.35, null, null],
        upTo400: [59, 59, 61.95, 32.45, 30.98],
        upTo600: [90, 90, 94.5, 49.5, 47.25],
        over600: [125, 125, 131.25, 68.75, 65.63]
      },
      // Tricycles not over 450kg unladen
      tricycle: { small: [27, 27, 28.35, null, null], other: [125, 125, 131.25, 68.75, 65.63] },
    
      // Motorhomes over 3,500kg revenue weight
      motorhomeHeavy: [177, 177, 185.85, 97.35, 92.93]
    }
  },
  {
    // Announced at Budget 2026 (28 Oct 2026): RPI uprating from 1 April 2027.
    // 12-month rates from HMRC's 'Budget 2026 – Overview of tax legislation and rates', Annex A (checked 4 Dec 2026).
    from: '2027-04-01', label: '2027–28',
    note: 'as published by HMRC at Budget 2026 (Annex A), checked 4 Dec 2026',
    source: 'https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances',
    // Budget 2026 made no change to the historic exemption or to how imports are taxed (checked 4 Dec 2026).
    historic: { years: 40 },
    imports: { useFirstRegistrationAnywhere: true },
    rates: {
      cars2017: {
        standard: ved(210),
        expensive: ved(210 + 460),                   // standard rate + £460 expensive car supplement
        // First-year rate by CO2: [max g/km, petrol / RDE2 diesel / alt fuel / electric, other diesel (one band up)]
        firstYear: [
          [0, 10, 10], [50, 120, 140], [75, 140, 295], [90, 295, 380], [100, 380, 425],
          [110, 425, 475], [130, 475, 585], [150, 585, 1475], [170, 1475, 2375],
          [190, 2375, 3575], [225, 3575, 5070], [255, 5070, 5950], [Infinity, 5950, 5950]
        ]
      },
      cars2001: [
        ['A', 'up to 100 g/km', 100, ved(20, false)],
        ['B', '101-110 g/km', 110, ved(20, false)],
        ['C', '111-120 g/km', 120, ved(35, false)],
        ['D', '121-130 g/km', 130, ved(180)],
        ['E', '131-140 g/km', 140, ved(210)],
        ['F', '141-150 g/km', 150, ved(235)],
        ['G', '151-165 g/km', 165, ved(290)],
        ['H', '166-175 g/km', 175, ved(340)],
        ['I', '176-185 g/km', 185, ved(375)],
        ['J', '186-200 g/km', 200, ved(430)],
        ['K', '201-225 g/km', 225, ved(465)],
        ['L', '226-255 g/km', 255, ved(795)],
        ['M', 'over 255 g/km', Infinity, ved(825)]
      ],
      engine: { upTo1549: ved(240), over1549: ved(390) },
      lgv: { standard: ved(375), euro: ved(140) },
      motorcycle: { zero: ved(28, false), upTo150: ved(28, false), upTo400: ved(62), upTo600: ved(94), over600: ved(131) },
      tricycle: { small: ved(28, false), other: ved(131) },
      // Private HGV (motorhomes over 3,500kg): not listed in Annex A. It has matched the trade licence rate
      // (£177 in 2026-27), which goes to £185. Confirm against GOV.UK when its tables update in April 2027.
      motorhomeHeavy: ved(185)
    }
  }
];

// Pick the rate set in force today (UK date), or on ?taxdate=YYYY-MM-DD for testing
const TAX = (() => {
  let day = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
  try { const t = new URLSearchParams(location.search).get('taxdate'); if (/^\d{4}-\d{2}-\d{2}$/.test(t || '')) day = t; } catch (e) {}
  const set = RATE_SETS.filter(s => s.from <= day).sort((a, b) => b.from.localeCompare(a.from))[0] || RATE_SETS[0];
  return Object.assign({ day, label: set.label, from: set.from, note: set.note, source: set.source,
    historicRule: set.historic || { years: 40 }, importRule: set.imports || { useFirstRegistrationAnywhere: true } }, set.rates);
})();

const gbp = n => '£' + (Number.isInteger(n) ? n.toLocaleString('en-GB') : n.toFixed(2));

// The five payment options exactly as GOV.UK lists them. 'Not available' where GOV.UK says N/A.
// Monthly Direct Debit: GOV.UK gives the 12-instalment total. Splitting it in pennies doesn't always
// come out even (e.g. £36.75 / 12 = £3.0625), so the monthly figure is shown as "about".
function rateRows(r) {
  const na = 'Not available';
  const month = r[2] / 12;
  const even = Math.round(month * 100) === month * 100;
  return [
    ['12 months, single payment', gbp(r[0]), ''],
    ['12 months, single payment by Direct Debit', gbp(r[1]), ''],
    ['12 months, monthly Direct Debit', gbp(r[2]) + ' total', (even ? '12 × ' : '12 payments of about ') + gbp(+month.toFixed(2))],
    ['6 months, single payment', r[3] != null ? gbp(r[3]) : na, ''],
    ['6 months, single payment by Direct Debit', r[4] != null ? gbp(r[4]) : na, '']
  ];
}

// DVLA dates come as 'YYYY-MM' (current API) or as separate year + month numbers (API v1.2 spec). Returns 'YYYY-MM' or null.
function ym(m, y) {
  if (typeof m === 'string' && /^\d{4}-\d{2}/.test(m)) return m.slice(0, 7);
  if (y && m) return y + '-' + String(m).padStart(2, '0');
  return null;
}
// First registration anywhere in the world. For an import this is the date abroad, which is what sets the tax rules.
const regAnywhere = dv => ym(dv.monthOfFirstRegistration, dv.yearOfFirstRegistration);
// First registration with DVLA. DVLA only sends this when it differs, i.e. for imported vehicles.
const regDvla = dv => ym(dv.monthOfFirstDvlaRegistration || dv.monthOfFirstRegistrationWithDVLA, dv.yearOfFirstRegistrationWithDVLA);
const isImport = dv => { const a = regAnywhere(dv), d = regDvla(dv); return !!(a && d && d > a); };
const monthName = s => { const [y, m] = s.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); };

// 'YYYY-MM' of first registration, or null if it can't be told reliably
function firstReg(dv) {
  // Imports: DVLA taxes on the first registration anywhere (rule kept per tax year in RATE_SETS)
  if (TAX.importRule && TAX.importRule.useFirstRegistrationAnywhere === false) { const d = regDvla(dv); if (d) return d; }
  const r = regAnywhere(dv);
  if (r) return r;
  const y = dv.yearOfManufacture;
  if (!y || y === 2017 || y === 2001) return null; // years that straddle a rate change
  return y + '-06';
}

function classify(dv, opts) {
  if (opts.motorhome) return 'motorhome';
  const ta = String(dv.typeApproval || '').toUpperCase();
  const wp = String(dv.wheelplan || '').toUpperCase();
  if (/^3 WHEEL/.test(wp) || /^L[25]/.test(ta)) return 'tricycle';
  if (/^2 WHEEL/.test(wp) || /^L/.test(ta)) return 'motorcycle';
  if (/^N1/.test(ta)) return dv.revenueWeight > 3500 ? 'heavy' : 'lgv';
  if (/^N[23]/.test(ta) || /^M[23]/.test(ta) || dv.revenueWeight > 3500) return 'heavy';
  return 'car';
}

// dv = DVLA vehicle object. opts = { motorhome: true } to force motorhome rates.
// Returns { kind, basis, rows:[[label, cost, note]], notes:[text], headline } (headline = short text for the header badge)
function baseTax(dv, opts = {}) {
  if (!dv) return null;
  const out = { kind: '', basis: '', rows: [], notes: [], headline: null };
  const fuel = String(dv.fuelType || '').toUpperCase();
  const electric = fuel === 'ELECTRICITY' || fuel === 'ELECTRIC';
  const cc = dv.engineCapacity;
  const f = firstReg(dv);
  const kind = out.kind = classify(dv, opts);
  const T = TAX;

  const set = (basis, r, headlineSuffix) => {
    out.basis = basis;
    out.rows = rateRows(r);
    out.headline = gbp(r[0]) + (headlineSuffix || ' a year');
  };
  const needCc = () => { out.notes.push('The DVLA data has no engine size for this vehicle, so the rate cannot be worked out.'); return out; };

  if (kind === 'heavy') {
    out.basis = 'Vehicle over 3,500kg';
    out.notes.push('Road tax for vehicles over 3,500kg (HGVs, buses) is not covered by the rate tables used here.');
    return out;
  }

  if (kind === 'motorcycle') {
    if (!electric && cc == null) return needCc();
    const m = T.motorcycle;
    const r = electric ? m.zero : cc <= 150 ? m.upTo150 : cc <= 400 ? m.upTo400 : cc <= 600 ? m.upTo600 : m.over600;
    set('Motorcycle · ' + (electric ? 'zero emission' : cc + 'cc'), r);
    return out;
  }

  if (kind === 'tricycle') {
    if (!electric && cc == null) return needCc();
    set('Tricycle · ' + (electric ? 'zero emission' : cc + 'cc'), electric || cc <= 150 ? T.tricycle.small : T.tricycle.other);
    out.notes.push('These rates are for tricycles not over 450kg unladen. A heavier one is taxed differently.');
    return out;
  }

  if (kind === 'motorhome') {
    const w = dv.revenueWeight;
    if (w > 3500) {
      set('Motorhome · over 3,500kg (private heavy goods)', T.motorhomeHeavy);
    } else {
      if (cc == null) return needCc();
      set('Motorhome · 3,500kg or under · ' + cc + 'cc', cc <= 1549 ? T.engine.upTo1549 : T.engine.over1549);
      if (!w) out.notes.push('The DVLA data has no weight for this vehicle, so it is assumed to be 3,500kg or under.');
    }
    out.notes.push('Motorhomes registered between 1 April 2017 and 11 March 2020 in the M1SP category, with a CO2 figure on the type approval certificate, may be rated differently. GOV.UK gives no figures for that case.');
    return out;
  }

  // Cars and vans depend on when they were first registered (anywhere in the world, for imports)
  const imported = isImport(dv);
  if (imported) out.notes.push('Imported vehicle: first registered abroad in ' + monthName(f) + ' and with DVLA in ' + monthName(regDvla(dv)) + '. DVLA uses the first registration date abroad to decide which tax rules apply, not the date it was registered in the UK.');
  if (!f) {
    out.notes.push('Could not tell the first registration date, so the road tax cost cannot be worked out.');
    return out;
  }

  if (kind === 'lgv') {
    if (f < '2001-03') {
      if (cc == null) return needCc();
      set('Light goods vehicle registered before 1 March 2001 · ' + cc + 'cc', cc <= 1549 ? T.engine.upTo1549 : T.engine.over1549);
    } else {
      const euro = String(dv.euroStatus || '').toUpperCase();
      const e4 = f >= '2003-03' && f <= '2006-12' && /EURO ?4/.test(euro);
      const e5 = f >= '2009-01' && f <= '2010-12' && /EURO ?5/.test(euro);
      set('Light goods vehicle (van up to 3,500kg)' + (e4 || e5 ? ' · ' + (e4 ? 'Euro 4' : 'Euro 5') + ' compliant' : ''), e4 || e5 ? T.lgv.euro : T.lgv.standard);
    }
    return out;
  }

  // ----- Cars -----
  // No CO2 figure (e.g. many Japanese and other non-EU imports): DVLA taxes the car as private/light goods (PLG) by engine size
  // DVLA sends co2Emissions: 0 (or nothing) when it holds no CO2 figure. Only a zero-emission vehicle really has 0 g/km,
  // so 0 on a petrol, diesel or hybrid car means "no figure held" (common on imports such as Japanese-market cars).
  const noCo2 = !electric && (dv.co2Emissions == null || Number(dv.co2Emissions) === 0);
  if (f >= '2001-03' && noCo2) {
    if (cc == null) return needCc();
    set('Private/light goods (no CO2 figure held) · ' + cc + 'cc', cc <= 1549 ? T.engine.upTo1549 : T.engine.over1549);
    out.notes.push('DVLA holds no CO2 figure for this car' + (dv.co2Emissions === 0 ? ' (it shows 0 g/km, which only a zero-emission car can have)' : '') + (imported ? ' (common for imports without UK or EU emissions approval, such as Japanese-market cars)' : '') + ', so it is taxed in the private/light goods class by engine size. If the V5C shows a CO2 figure, the CO2 band applies instead.');
    return out;
  }

  if (f >= '2017-04') {
    const c = T.cars2017;
    out.basis = 'Car registered on or after 1 April 2017' + (dv.co2Emissions != null ? ' · ' + dv.co2Emissions + ' g/km' : '');
    // Since 1 April 2025 electric cars pay the same standard rate as petrol and diesel (GOV.UK table: 'Petrol or diesel, Electric & Alternative Fuel')
    out.rows = rateRows(c.standard);
    out.headline = gbp(c.standard[0]) + ' a year';
    // First-year rate only applies while the car is under a year old
    const [fy, fm] = f.split('-').map(Number);
    const now = new Date();
    const ageMonths = (now.getFullYear() - fy) * 12 + (now.getMonth() + 1 - fm);
    const co2 = electric ? 0 : dv.co2Emissions;
    if (ageMonths < 12 && co2 != null && !imported) {
      const band = c.firstYear.find(b => co2 <= b[0]);
      const otherDiesel = /DIESEL/.test(fuel) && String(dv.realDrivingEmissions) !== '2';
      const v = otherDiesel ? band[2] : band[1];
      out.rows.unshift(['First-year rate (car is under 12 months old)', gbp(v), co2 + ' g/km' + (otherDiesel ? ', diesel without RDE2' : '')]);
      out.headline = gbp(v) + ' (first year)';
    }
    const x = c.expensive;
    // DVLA's artEndDate = 'additional rate of tax applicable until'. If it is in the future, the supplement applies.
    const art = dv.artEndDate && new Date(dv.artEndDate) > now ? dv.artEndDate : null;
    if (imported && ageMonths < 12) out.notes.push('As an import first registered abroad under a year ago, the first UK tax payment may be charged at the first-year CO2 rate. Check with DVLA when registering it.');
    if (art && !(electric && f < '2025-04')) {
      out.rows = rateRows(x);
      out.headline = gbp(x[0]) + ' a year';
      out.basis += ' · expensive car supplement';
      out.notes.push('DVLA records the expensive car supplement on this vehicle until ' + new Date(art).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + ', after which it drops to ' + gbp(c.standard[0]) + ' a year.');
      return out;
    }
    if (dv.artEndDate) return out;  // supplement period already over
    if (electric && f < '2025-04') { out.notes.push('Electric cars registered before 1 April 2025 do not pay the expensive car supplement.'); return out; }
    out.notes.push('If the list price was over £40,000 (£50,000 for electric) an extra supplement applies for 5 years from the second tax payment, making it ' + gbp(x[0]) + ' for 12 months (' + gbp(x[2]) + ' by monthly Direct Debit). List price is not in the DVLA data, so it is not included above.');
    return out;
  }

  if (f >= '2001-03') {
    const co2 = electric ? 0 : dv.co2Emissions;
    let band = T.cars2001.find(b => co2 <= b[2]);
    // Cars registered before 23 March 2006 with over 225 g/km are in Band K
    if (co2 > 225 && f < '2006-03') band = T.cars2001.find(b => b[0] === 'K');
    if (co2 > 225 && f === '2006-03') out.notes.push('Cars registered before 23 March 2006 with over 225 g/km are in Band K (' + gbp(445) + '). This one was registered in March 2006, so check the exact date on the V5C.');
    set('Car registered 1 March 2001 to 31 March 2017 · Band ' + band[0] + ' (' + band[1] + ')', band[3]);
    if (imported) out.notes.push('First registered before 1 April 2017, so it stays on the older CO2 band rules with no expensive car supplement, even though it came to the UK later.');
    return out;
  }

  if (cc == null) return needCc();
  set('Car registered before 1 March 2001 · ' + cc + 'cc', cc <= 1549 ? T.engine.upTo1549 : T.engine.over1549);
  return out;
}

// ----- Historic (classic) vehicles -----
// GOV.UK (https://www.gov.uk/historic-vehicles, leaflet INF34):
//  * Vehicle tax: from 1 April each year, vehicles built before 1 January 40 years earlier can go in the
//    'historic vehicle' tax class (£0). From 1 April 2026 that means built before 1 January 1986.
//    If the build date isn't known, first registered before 8 January of that year counts.
//  * Not for vehicles used for hire or reward, or commercially for a trade or business.
//  * It is not automatic: apply at a Post Office, and tax (at £0) and insure it every year.
//  * MOT: not needed if built or first registered more than 40 years ago and not substantially changed.
function historic(dv, now = new Date(TAX.day + 'T12:00:00')) {
  const y = now.getFullYear();
  const taxYear = now >= new Date(y, 3, 1) ? y : y - 1;   // the 1 April the current rule started
  const rule = TAX.historicRule;                          // from the rate set in force (see RATE_SETS)
  const cutoff = rule.fixedCutoff || taxYear - rule.years; // built before 1 January of this year qualifies
  const yom = Number(dv.yearOfManufacture) || null;
  const reg = regAnywhere(dv);                            // 'YYYY-MM', first registration anywhere
  const regYear = reg ? Number(reg.slice(0, 4)) : null;
  const h = { cutoff, taxYear, status: 'no', motExempt: false, fixed: !!rule.fixedCutoff };

  if (yom) {
    if (yom < cutoff) h.status = 'eligible';
    else if (yom === cutoff) h.status = 'soon';
  } else if (regYear) {
    if (regYear < cutoff) h.status = 'eligible';
    else if (reg === cutoff + '-01') h.status = 'check';  // qualifies only if registered 1-7 January
    else if (regYear === cutoff) h.status = 'soon';
  }

  // MOT: more than 40 years since it was built or first registered (rolling, day by day)
  const fortyAgo = new Date(y - 40, now.getMonth(), now.getDate());
  if (reg) { const [ry, rm] = reg.split('-').map(Number); if (new Date(ry, rm, 1) <= fortyAgo) h.motExempt = true; }
  if (yom && new Date(yom + 1, 0, 1) <= fortyAgo) h.motExempt = true;
  return h;
}

function roadTax(dv, opts = {}) {
  const out = baseTax(dv, opts);
  if (!out) return out;
  out.imported = isImport(dv);
  const h = out.historic = historic(dv);
  const how = 'It is not automatic: apply at a Post Office that deals with vehicle tax, with the V5C, a valid MOT (if needed) and insurance. You still have to tax it (at £0) and insure it every year.';
  const notFor = 'The historic class is not for vehicles used for hire or reward, or commercially for a trade or business.';
  if (h.status === 'eligible' || h.status === 'check') {
    // Only the historic tax class is shown; the normal rates are left out.
    out.rows = [['Historic vehicle tax class', '£0', h.status === 'check' ? 'only if first registered 1 to 7 January ' + h.cutoff : 'built before 1 January ' + h.cutoff]];
    out.headline = h.status === 'check' ? '£0 if historic (check V5C)' : '£0 a year (historic)';
    out.basis = 'Historic vehicle';
    out.notes.unshift(notFor, how);
    if (h.status === 'check') out.notes.unshift('This vehicle was first registered in January ' + h.cutoff + ' and the DVLA data has no build year. It qualifies only if the V5C shows it was registered between 1 and 7 January.');
  } else if (h.status === 'soon') {
    if (!h.fixed) out.notes.unshift('This vehicle should qualify for the historic vehicle tax class (£0) from 1 April ' + (h.taxYear + 1) + ', when it is ' + TAX.historicRule.years + ' years old. ' + notFor);
  }
  if (h.motExempt) out.notes.push('MOT: vehicles built or first registered more than 40 years ago do not need an MOT, unless they have been substantially changed (for example a new chassis, body, axles or engine that changes how it works). It must still be kept roadworthy.');
  return out;
}
