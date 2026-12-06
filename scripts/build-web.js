const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'www');
const files = [
  'index.html',
  'prices.html',
  'reference.html',
  'reference.css',
  'reference.js',
  'privacy.html',
  'quote.html',
  'quote.css',
  'quote.js',
  'cutting.html',
  'cutting.css',
  'cutting.js',
  'cutting-core.js',
  'store.js',
  'xlsx.js',
  'styles.css',
  'prices.css',
  'catalog.js',
  'calculator.js',
  'app.js',
  'price-config.js',
  'app-config.js',
  'lang-init.js',
  'privacy.js',
  '_headers',
  'prices.js',
  'manifest.webmanifest',
  'service-worker.js'
];
const icons = [
  'app-icon.svg',
  'app-icon-180.png',
  'app-icon-192.png',
  'app-icon-512.png',
  'app-icon-maskable-192.png',
  'app-icon-maskable-512.png'
];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
files.forEach(function (file) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
});
fs.mkdirSync(path.join(output, 'icons'), { recursive: true });
icons.forEach(function (file) {
  fs.copyFileSync(path.join(root, 'icons', file), path.join(output, 'icons', file));
});
console.log('Copied Metal Calculator web assets to www/.');
