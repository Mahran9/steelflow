// Usage: node scripts/check-release.js [web|store]
// web   : checks what a web (PWA) release needs.
// store : also checks what Google Play / App Store need.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const target = process.argv[2] === 'store' ? 'store' : 'web';
const read = function (file) { return fs.readFileSync(path.join(root, file), 'utf8'); };
const exists = function (file) { return fs.existsSync(path.join(root, file)); };
const blockers = [], warnings = [], passed = [];
function check(list, ok, passMessage, failMessage) { (ok ? passed : list).push(ok ? passMessage : failMessage); }

// Support email (stores and the privacy page need a working contact)
const email = (read('app-config.js').match(/supportEmail:\s*'([^']*)'/) || [])[1] || '';
check(blockers, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email), 'Support email set: ' + email,
  'app-config.js: supportEmail is empty or invalid.');

// Files the app, service worker, manifest and build script point to must exist
const sw = read('service-worker.js');
const cached = (sw.match(/APP_FILES = \[([\s\S]*?)\];/) || [, ''])[1].match(/'\.\/[^']*'/g) || [];
const missing = cached.map(function (s) { return s.slice(3, -1); })
  .filter(function (file) { return file && !exists(file); });
check(blockers, !missing.length, 'Every file in the service worker cache list exists.',
  'service-worker.js lists missing files: ' + missing.join(', '));
const manifest = JSON.parse(read('manifest.webmanifest'));
const missingIcons = manifest.icons.map(function (i) { return i.src.replace('./', ''); }).filter(function (f) { return !exists(f); });
check(blockers, !missingIcons.length, 'Every manifest icon exists.', 'manifest icons missing: ' + missingIcons.join(', '));
check(blockers, exists('privacy.html') && exists('icons/app-icon-1024.png'), 'Privacy page and 1024 px store icon exist.',
  'privacy.html or icons/app-icon-1024.png is missing.');

// Store identity
const appId = JSON.parse(read('capacitor.config.json')).appId;
check(target === 'store' ? blockers : warnings, appId !== 'com.metalcalculator.app',
  'appId is customised: ' + appId, 'capacitor.config.json: appId is still the default com.metalcalculator.app (set one you own before any store upload).');

// Live prices are optional: the app works with prices the user enters
const apiUrl = (read('price-config.js').match(/METAL_CALCULATOR_PRICE_API_URL\s*=\s*'([^']*)'/) || [])[1] || '';
check(warnings, Boolean(apiUrl), 'Live price API URL is set.', 'price-config.js: no live price API URL (optional; users enter supplier prices themselves).');
const wrangler = read('api/wrangler.toml');
check(warnings, !/YOUR_PRODUCTION_DOMAIN|REPLACE_WITH_/.test(wrangler), 'api/wrangler.toml has no placeholders.',
  'api/wrangler.toml still has placeholders (only needed if you deploy the live price API).');

console.log('Release check for target: ' + target + '\n');
passed.forEach(function (m) { console.log('  OK       ' + m); });
warnings.forEach(function (m) { console.log('  WARNING  ' + m); });
blockers.forEach(function (m) { console.log('  BLOCKER  ' + m); });
console.log('\n' + (blockers.length ? blockers.length + ' blocker(s) must be fixed.' : 'No blockers for this target.'));
process.exit(blockers.length ? 1 : 0);
