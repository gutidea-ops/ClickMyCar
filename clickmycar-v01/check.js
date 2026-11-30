// ClickMyCar: quick self-test of your keys:  node check.js AB12CDE
const { E, lookupDvla, lookupMot } = require('./lib');
const reg = (process.argv[2] || '').replace(/\s/g, '').toUpperCase();
(async () => {
  console.log('\nKeys found in .env:');
  for (const k of ['MOT_CLIENT_ID', 'MOT_CLIENT_SECRET', 'MOT_API_KEY', 'MOT_TOKEN_URL', 'DVLA_API_KEY'])
    console.log('  ' + (E[k] ? '✓' : '✗ MISSING') + ' ' + k);
  if (!reg) return console.log('\nNow run it with a reg, e.g.  node check.js AB12CDE\n');
  console.log('\nLooking up ' + reg + ' ...\n');
  const [d, m] = await Promise.all([lookupDvla(reg), lookupMot(reg)]);
  console.log('DVLA (tax, MOT status, specs):', d.ok ? '✓ PASS — ' + Object.keys(d.data).length + ' fields' : '✗ FAIL — ' + JSON.stringify(d.error));
  console.log('DVSA (MOT history):          ', m.ok ? '✓ PASS — ' + (m.data.motTests || []).length + ' MOT tests' : '✗ FAIL — ' + JSON.stringify(m.error));
  if (d.ok) console.log('\n', d.data.make, d.data.colour, d.data.yearOfManufacture, '| tax:', d.data.taxStatus, '| MOT:', d.data.motStatus);
  console.log('');
})();
