// Copies the web app into www/ for publishing. The file list is the one the service worker caches for offline use
// (service-worker.js APP_FILES), so the published site and the offline cache can never disagree.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'www');
const worker = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
const listed = Array.from(worker.matchAll(/'\.\/([^']+)'/g), function (m) { return m[1]; }).filter(function (f) { return f && !f.endsWith('/'); });
const files = Array.from(new Set(listed.concat(['service-worker.js', '_headers'])));

const missing = files.filter(function (file) { return !fs.existsSync(path.join(root, file)); });
if (missing.length) {
  console.error('Missing files listed by the service worker: ' + missing.join(', '));
  process.exit(1);
}

fs.rmSync(output, { recursive: true, force: true });
files.forEach(function (file) {
  const target = path.join(output, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(root, file), target);
});
console.log('Copied ' + files.length + ' Metals Calculator web files to www/.');
