// Dry run for a supplier configuration: node api/check-feed.mjs api/suppliers.json
// Fetches every feed through the same Worker code that production uses and reports,
// per section, whether the price would be shown, is stale (quote required) or unreachable.
import fs from 'node:fs';
import worker, { parseFeeds } from './worker.js';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node api/check-feed.mjs <suppliers.json>');
  process.exit(2);
}
const raw = fs.readFileSync(file, 'utf8');
const feeds = parseFeeds({ SUPPLIER_PRICE_FEEDS: raw });
if (!feeds || !feeds.length) {
  console.error('INVALID: the file is not a valid supplier list (see api/README.md for the format).');
  process.exit(1);
}
const origin = 'https://check.local';
const env = {
  APP_ORIGINS: origin,
  SUPPLIER_PRICE_FEEDS: raw,
  PRICE_FEED_HOSTS: Array.from(new Set(feeds.map(function (f) { return new URL(f.feedUrl).hostname; }))).join(',')
};
let problems = 0;
for (const feed of feeds) {
  console.log('\n' + feed.name + '  [' + feed.id + ', ' + feed.market + ', ' + (feed.frequency || 'daily') + ']');
  const response = await worker.fetch(new Request('https://check.local/api/prices', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      market: feed.market, currency: feed.currency,
      items: feed.profileIds.slice(0, 20).map(function (id) { return { sectionId: id, quantityKg: 1000 }; })
    })
  }), env);
  const payload = await response.json();
  if (!response.ok) { console.log('  FAILED: ' + payload.errorCode); problems++; continue; }
  for (const result of payload.results) {
    const offer = result.offers.find(function (o) { return o.supplierName === feed.name; });
    if (offer) console.log('  OK       ' + result.sectionId + '  ' + offer.originalPricePerKg + ' ' + offer.originalCurrency + '/kg  (price date ' + offer.priceDate + ')');
    else if (result.unavailable.some(function (u) { return u.name === feed.name; })) { console.log('  UNREACHABLE ' + result.sectionId + ' (host not allowed, bad response, or not JSON)'); problems++; }
    else { console.log('  STALE/MISSING ' + result.sectionId + ' (no offer, expired, or older than the ' + (feed.frequency || 'daily') + ' window)'); problems++; }
  }
}
console.log('\n' + (problems ? problems + ' problem(s) found.' : 'All configured sections return a current price.'));
process.exit(problems ? 1 : 0);
