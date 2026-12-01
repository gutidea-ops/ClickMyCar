// ClickMyCar: share with friends for testing.  node share.js
// Starts ClickMyCar and opens a free Cloudflare "quick tunnel", which gives a public https:// link.
// The link works while this window stays open. Close it (or press Ctrl+C) and the link stops working.
const { fork, spawn } = require('child_process'), crypto = require('crypto'), path = require('path');
const { E } = require('./lib');

const PORT = E.PORT || 3000;
// A secret code in the link, so only people you send it to can do real lookups (and use your API quota)
const CODE = E.ACCESS_CODE || crypto.randomBytes(4).toString('hex');
const INSTALL = process.platform === 'win32' ? 'winget install --id Cloudflare.cloudflared'
  : process.platform === 'darwin' ? 'brew install cloudflared'
  : 'see https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/';

const server = fork(path.join(__dirname, 'server.js'), [], { env: { ...process.env, ACCESS_CODE: CODE, NO_OPEN: '1', PORT } });
let tunnel = null;
const stop = () => { if (tunnel) tunnel.kill(); server.kill(); process.exit(0); };
process.on('SIGINT', stop); process.on('SIGTERM', stop);
server.on('exit', code => { if (tunnel) tunnel.kill(); process.exit(code || 0); });

server.on('message', msg => {
  if (!msg || !msg.ready || tunnel) return;
  console.log('  Opening a public link (takes a few seconds)...');
  tunnel = spawn(E.CLOUDFLARED || 'cloudflared', ['tunnel', '--no-autoupdate', '--url', 'http://localhost:' + PORT]);
  let found = false, log = '';
  const read = buf => {
    log += buf;
    const m = !found && log.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (!m) return;
    found = true;
    const link = m[0] + '/?code=' + CODE;
    console.log('\n  ==========================================================');
    console.log('  Send this link to your friends:\n\n    ' + link + '\n');
    console.log('  It works on phones and computers, anywhere (not just your Wi-Fi).');
    console.log('  It stops working when you close this window.');
    console.log('  Each run gives a new link; set ACCESS_CODE in .env to keep the same code.');
    console.log('  ==========================================================\n');
  };
  tunnel.stdout.on('data', read); tunnel.stderr.on('data', read);
  tunnel.on('error', err => {
    console.log(err.code === 'ENOENT'
      ? '\n  To make a public link, install the free "cloudflared" tool once:\n    ' + INSTALL +
        '\n  then run share again. (ClickMyCar is still running locally at http://localhost:' + PORT + ')\n'
      : '\n  Could not start cloudflared: ' + err.message + '\n');
  });
  tunnel.on('exit', code => { if (!found && code) console.log('\n  The public link could not be opened. cloudflared said:\n' + log.slice(-800)); });
});
