import assert from 'node:assert/strict';
import test from 'node:test';
import priceWorker from '../worker.js';

const appOrigin = 'https://app.example.test';
const supplierFeed = {
  id: 'test-us',
  name: 'Test supplier',
  supplierType: 'authorized_distributor',
  market: 'us',
  currency: 'USD',
  profileIds: ['hea-100'],
  feedUrl: 'https://feeds.example.test/prices.json',
  sourceUrl: 'https://supplier.example.test/steel',
  contactUrl: 'https://supplier.example.test/contact'
};

function priceRequest(body) {
  return new Request('https://prices.example.test/api/prices', {
    method: 'POST',
    headers: {
      Origin: appOrigin,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
}

function environment(feeds) {
  return {
    APP_ORIGINS: appOrigin,
    PRICE_FEED_HOSTS: 'feeds.example.test',
    SUPPLIER_PRICE_FEEDS: JSON.stringify(feeds)
  };
}

test('rejects origins not explicitly allowed by the app configuration', async function () {
  const request = new Request('https://prices.example.test/api/health', {
    headers: { Origin: 'https://untrusted.example' }
  });
  const response = await priceWorker.fetch(request, environment([]));
  assert.equal(response.status, 403);
  assert.equal((await response.json()).errorCode, 'ORIGIN_NOT_ALLOWED');
});

test('returns no invented offers when no suppliers are configured', async function () {
  const response = await priceWorker.fetch(priceRequest({
    market: 'us',
    currency: 'USD',
    items: [{ sectionId: 'hea-100', quantityKg: 1000 }]
  }), environment([]));
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.deepEqual(payload.results[0].offers, []);
  assert.deepEqual(payload.results[0].quoteRequired, []);
});

test('converts only a fresh exact-match supplier price and retains its source date', async function (context) {
  const originalFetch = globalThis.fetch;
  const now = new Date();
  const priceDate = new Date(now.getTime() - 5 * 60 * 1000).toISOString();
  const validUntil = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
  context.after(function () { globalThis.fetch = originalFetch; });
  globalThis.fetch = async function (input) {
    const url = String(input);
    if (url === supplierFeed.feedUrl) {
      return new Response(JSON.stringify({
        offers: [{
          sectionId: 'hea-100',
          pricePerKg: 10,
          currency: 'USD',
          priceDate: priceDate,
          validUntil: validUntil,
          productUrl: 'https://supplier.example.test/item/hea-100'
        }]
      }), { headers: { 'Content-Type': 'application/json' } });
    }
    if (url === 'https://open.er-api.com/v6/latest/USD') {
      return new Response(JSON.stringify({
        result: 'success',
        rates: { SAR: 3.75 },
        time_last_update_utc: now.toISOString()
      }), { headers: { 'Content-Type': 'application/json' } });
    }
    throw new Error('Unexpected request: ' + url);
  };

  const response = await priceWorker.fetch(priceRequest({
    market: 'us',
    currency: 'SAR',
    items: [{ sectionId: 'hea-100', quantityKg: 1000 }]
  }), environment([supplierFeed]));
  const payload = await response.json();
  const offer = payload.results[0].offers[0];
  assert.equal(response.status, 200);
  assert.equal(offer.pricePerKg, 37.5);
  assert.equal(offer.currency, 'SAR');
  assert.equal(offer.originalCurrency, 'USD');
  assert.equal(offer.priceDate, priceDate);
  assert.equal(offer.supplierName, 'Test supplier');
});

test('marks old unmatched prices as quote-required instead of presenting them as live', async function (context) {
  const originalFetch = globalThis.fetch;
  context.after(function () { globalThis.fetch = originalFetch; });
  globalThis.fetch = async function () {
    return new Response(JSON.stringify({
      offers: [{
        sectionId: 'hea-100',
        pricePerKg: 10,
        currency: 'USD',
        priceDate: '2020-01-01T00:00:00Z',
        productUrl: 'https://supplier.example.test/item/hea-100'
      }]
    }), { headers: { 'Content-Type': 'application/json' } });
  };
  const response = await priceWorker.fetch(priceRequest({
    market: 'us',
    currency: 'USD',
    items: [{ sectionId: 'hea-100', quantityKg: 1000 }]
  }), environment([supplierFeed]));
  const payload = await response.json();
  assert.deepEqual(payload.results[0].offers, []);
  assert.equal(payload.results[0].quoteRequired[0].name, 'Test supplier');
});

test('rejects malformed or duplicate requested sections', async function () {
  const response = await priceWorker.fetch(priceRequest({
    market: 'worldwide',
    currency: 'USD',
    items: [
      { sectionId: 'hea-100', quantityKg: 1000 },
      { sectionId: 'hea-100', quantityKg: 2000 }
    ]
  }), environment([]));
  assert.equal(response.status, 400);
  assert.equal((await response.json()).errorCode, 'INVALID_REQUEST');
});

function feedResponder(priceDate, extra) {
  return async function (input) {
    if (String(input) === supplierFeed.feedUrl) {
      return new Response(JSON.stringify({
        offers: [Object.assign({ sectionId: 'hea-100', pricePerKg: 2, currency: 'USD', priceDate: priceDate }, extra || {})]
      }), { headers: { 'Content-Type': 'application/json' } });
    }
    throw new Error('Unexpected request: ' + input);
  };
}

async function compare(feed) {
  const response = await priceWorker.fetch(priceRequest({
    market: 'us', currency: 'USD', items: [{ sectionId: 'hea-100', quantityKg: 1000 }]
  }), environment([feed]));
  return { status: response.status, payload: await response.json() };
}

const daysAgo = function (days) { return new Date(Date.now() - days * 86400000).toISOString(); };

test('weekly suppliers keep a 5-day-old price current, daily suppliers do not', async function (context) {
  const originalFetch = globalThis.fetch;
  context.after(function () { globalThis.fetch = originalFetch; });
  globalThis.fetch = feedResponder(daysAgo(5));
  const weekly = await compare(Object.assign({}, supplierFeed, { frequency: 'weekly' }));
  assert.equal(weekly.payload.results[0].offers.length, 1);
  assert.equal(weekly.payload.results[0].offers[0].updateFrequency, 'weekly');
  const daily = await compare(Object.assign({}, supplierFeed, { frequency: 'daily' }));
  assert.equal(daily.payload.results[0].offers.length, 0);
  assert.equal(daily.payload.results[0].quoteRequired.length, 1);
});

test('monthly suppliers allow a 20-day-old price but not a 40-day-old one', async function (context) {
  const originalFetch = globalThis.fetch;
  context.after(function () { globalThis.fetch = originalFetch; });
  const feed = Object.assign({}, supplierFeed, { frequency: 'monthly' });
  globalThis.fetch = feedResponder(daysAgo(20));
  assert.equal((await compare(feed)).payload.results[0].offers.length, 1);
  globalThis.fetch = feedResponder(daysAgo(40));
  assert.equal((await compare(feed)).payload.results[0].offers.length, 0);
});

test('an expired validUntil overrides a recent priceDate', async function (context) {
  const originalFetch = globalThis.fetch;
  context.after(function () { globalThis.fetch = originalFetch; });
  globalThis.fetch = feedResponder(new Date(Date.now() - 3600000).toISOString(), {
    validUntil: new Date(Date.now() - 60000).toISOString()
  });
  const result = await compare(supplierFeed);
  assert.equal(result.payload.results[0].offers.length, 0);
  assert.equal(result.payload.results[0].quoteRequired.length, 1);
});

test('a price dated a minute ahead of the worker clock is tolerated', async function (context) {
  const originalFetch = globalThis.fetch;
  context.after(function () { globalThis.fetch = originalFetch; });
  globalThis.fetch = feedResponder(new Date(Date.now() + 60000).toISOString());
  assert.equal((await compare(supplierFeed)).payload.results[0].offers.length, 1);
});

test('rejects an unknown update frequency in the supplier configuration', async function () {
  const result = await compare(Object.assign({}, supplierFeed, { frequency: 'hourly' }));
  assert.equal(result.status, 503);
  assert.equal(result.payload.errorCode, 'PRICE_FEED_CONFIGURATION_INVALID');
});
