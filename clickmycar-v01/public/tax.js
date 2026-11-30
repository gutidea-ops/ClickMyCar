// ClickMyCar v01: road tax (VED) calculator.
// Rates from the GOV.UK vehicle tax rate tables (checked 30 Nov 2026):
//   cars from 1 Apr 2017, cars 1 Mar 2001 - 31 Mar 2017, cars and vans before 1 Mar 2001,
//   motorhomes, light goods vehicles, motorcycles and tricycles.
// >>> Update the numbers below every April when the rates change. <<<
//
// Every rate is [12-month single, 12-month Direct Debit, 12 monthly DD total, 6-month single, 6-month DD]
// (null = not available).

const TAX = {
  asOf: '30 Nov 2026',
  source: 'https://www.gov.uk/vehicle-tax-rate-tables',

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
};

const gbp = n => '£' + (Number.isInteger(n) ? n.toLocaleString('en-GB') : n.toFixed(2));

function rateRows(r) {
  const rows = [['12 months, single payment', gbp(r[0]), r[1] !== r[0] ? 'Direct Debit ' + gbp(r[1]) : '']];
  rows.push(['12 months, monthly Direct Debit', gbp(r[2]) + ' total', '12 × ' + gbp(+(r[2] / 12).toFixed(2))]);
  if (r[3] != null) rows.push(['6 months, single payment', gbp(r[3]), '']);
  if (r[4] != null) rows.push(['6 months, Direct Debit', gbp(r[4]), '']);
  return rows;
}

// 'YYYY-MM' of first registration, or null if it can't be told reliably
function firstReg(dv) {
  if (dv.monthOfFirstRegistration) return dv.monthOfFirstRegistration;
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
function roadTax(dv, opts = {}) {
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

  // Cars and vans depend on when they were first registered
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
  if (f >= '2017-04') {
    const c = T.cars2017;
    out.basis = 'Car registered on or after 1 April 2017' + (dv.co2Emissions != null ? ' · ' + dv.co2Emissions + ' g/km' : '');
    if (electric && f < '2025-04') {
      out.rows = [['Annual road tax', '£0', 'zero emission cars registered before April 2025 are exempt']];
      out.headline = '£0 a year';
    } else {
      out.rows = rateRows(c.standard);
      out.headline = gbp(c.standard[0]) + ' a year';
    }
    // First-year rate only applies while the car is under a year old
    const [fy, fm] = f.split('-').map(Number);
    const now = new Date();
    const ageMonths = (now.getFullYear() - fy) * 12 + (now.getMonth() + 1 - fm);
    const co2 = electric ? 0 : dv.co2Emissions;
    if (ageMonths < 12 && co2 != null) {
      const band = c.firstYear.find(b => co2 <= b[0]);
      const otherDiesel = /DIESEL/.test(fuel) && String(dv.realDrivingEmissions) !== '2';
      const v = otherDiesel ? band[2] : band[1];
      out.rows.unshift(['First-year rate (car is under 12 months old)', gbp(v), co2 + ' g/km' + (otherDiesel ? ', diesel without RDE2' : '')]);
      out.headline = gbp(v) + ' (first year)';
    }
    const x = c.expensive;
    out.notes.push('If the list price was over £40,000 (£50,000 for electric) an extra supplement applies for 5 years from the second tax payment, making it ' + gbp(x[0]) + ' for 12 months (' + gbp(x[2]) + ' by monthly Direct Debit). List price is not in the DVLA data, so it is not included above.');
    return out;
  }

  if (f >= '2001-03') {
    const co2 = electric ? 0 : dv.co2Emissions;
    if (co2 == null) {
      out.basis = 'Car registered 1 March 2001 to 31 March 2017';
      out.notes.push('The DVLA data has no CO2 figure for this car, so its tax band cannot be worked out. The figure is on the V5C.');
      return out;
    }
    let band = T.cars2001.find(b => co2 <= b[2]);
    // Cars registered before 23 March 2006 with over 225 g/km are in Band K
    if (co2 > 225 && f < '2006-03') band = T.cars2001.find(b => b[0] === 'K');
    if (co2 > 225 && f === '2006-03') out.notes.push('Cars registered before 23 March 2006 with over 225 g/km are in Band K (' + gbp(445) + '). This one was registered in March 2006, so check the exact date on the V5C.');
    set('Car registered 1 March 2001 to 31 March 2017 · Band ' + band[0] + ' (' + band[1] + ')', band[3]);
    return out;
  }

  if (cc == null) return needCc();
  set('Car registered before 1 March 2001 · ' + cc + 'cc', cc <= 1549 ? T.engine.upTo1549 : T.engine.over1549);
  return out;
}
