const allowedMarkets = new Set(['sa-gcc', 'europe', 'us', 'china', 'worldwide']);
const allowedCurrencies = new Set(['USD', 'SAR', 'EUR', 'CNY']);
const allowedSupplierTypes = new Set([
  'factory',
  'manufacturer_store',
  'authorized_distributor',
  'marketplace'
]);
const hour = 60 * 60 * 1000;
// How long a published price stays "current", by how often the supplier publishes it.
const frequencyPolicy = {
  daily: { maxAgeMs: 36 * hour, cacheSeconds: 30 * 60 },
  weekly: { maxAgeMs: 8 * 24 * hour, cacheSeconds: 6 * 60 * 60 },
  monthly: { maxAgeMs: 35 * 24 * hour, cacheSeconds: 24 * 60 * 60 }
};
const clockSkewMs = 5 * 60 * 1000;
const fxCacheSeconds = 60 * 60;
const maximumRequestBytes = 64000;
const maximumItems = 20;
const maximumFeeds = 50;

function response(body, status, origin, env) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Vary': 'Origin'
  });
  const allowedOrigins = String(env.APP_ORIGINS || '').split(',').map(function (value) {
    return value.trim();
  }).filter(Boolean);
  if (origin && allowedOrigins.indexOf(origin) !== -1) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
    headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status: status, headers: headers });
}

function validHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch (error) {
    return false;
  }
}

function parseFeeds(env) {
  let feeds;
  try {
    feeds = JSON.parse(env.SUPPLIER_PRICE_FEEDS || '[]');
  } catch (error) {
    console.error('Supplier price feed configuration is not valid JSON:', error);
    return null;
  }
  if (!Array.isArray(feeds) || feeds.length > maximumFeeds) return null;
  const valid = feeds.every(function (feed) {
    return feed && typeof feed.id === 'string'
      && typeof feed.name === 'string'
      && allowedSupplierTypes.has(feed.supplierType)
      && allowedMarkets.has(feed.market)
      && (feed.frequency === undefined || Object.prototype.hasOwnProperty.call(frequencyPolicy, feed.frequency))
      && allowedCurrencies.has(feed.currency)
      && Array.isArray(feed.profileIds)
      && feed.profileIds.every(function (id) { return /^[a-z0-9][a-z0-9-]{0,80}$/.test(id); })
      && validHttpsUrl(feed.feedUrl)
      && validHttpsUrl(feed.sourceUrl)
      && (!feed.contactUrl || validHttpsUrl(feed.contactUrl));
  });
  const ids = new Set(feeds.map(function (feed) { return feed && feed.id; }));
  return valid && ids.size === feeds.length ? feeds : null;
}

function validateRequest(body) {
  if (!body || !allowedMarkets.has(body.market) || !allowedCurrencies.has(body.currency)
    || !Array.isArray(body.items) || body.items.length < 1 || body.items.length > maximumItems) return false;
  const ids = new Set();
  return body.items.every(function (item) {
    if (!item || typeof item.sectionId !== 'string'
      || !/^[a-z0-9][a-z0-9-]{0,80}$/.test(item.sectionId)
      || !Number.isFinite(item.quantityKg) || item.quantityKg <= 0 || item.quantityKg > 10000000
      || ids.has(item.sectionId)) return false;
    ids.add(item.sectionId);
    return true;
  });
}

async function cachedJson(url, cacheSeconds, loader) {
  const cache = typeof caches !== 'undefined' && caches.default ? caches.default : null;
  const key = new Request(url);
  if (cache) {
    try {
      const hit = await cache.match(key);
      if (hit) return await hit.json();
    } catch (error) {
      console.error('Cache read failed:', error);
    }
  }
  const value = await loader();
  if (cache && value !== null && value !== undefined) {
    try {
      await cache.put(key, new Response(JSON.stringify(value), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=' + cacheSeconds }
      }));
    } catch (error) {
      console.error('Cache write failed:', error);
    }
  }
  return value;
}

async function fetchFeed(feed, env) {
  const policy = frequencyPolicy[feed.frequency || 'daily'];
  return cachedJson(feed.feedUrl, policy.cacheSeconds, function () { return fetchFeedUncached(feed, env); });
}

async function fetchFeedUncached(feed, env) {
  const feedUrl = new URL(feed.feedUrl);
  const permittedHosts = String(env.PRICE_FEED_HOSTS || '').split(',').map(function (host) {
    return host.trim().toLowerCase();
  }).filter(Boolean);
  if (!permittedHosts.length || permittedHosts.indexOf(feedUrl.hostname.toLowerCase()) === -1) {
    return { available: false };
  }

  const controller = new AbortController();
  const timeout = setTimeout(function () { controller.abort(); }, 9000);
  try {
    const result = await fetch(feedUrl.toString(), {
      headers: { Accept: 'application/json' },
      redirect: 'error',
      signal: controller.signal
    });
    if (!result.ok) {
      console.error('Supplier feed request failed:', feed.id, result.status);
      return { available: false };
    }
    const contentType = result.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      console.error('Supplier feed did not return JSON:', feed.id);
      return { available: false };
    }
    const data = await result.json();
    if (!data || !Array.isArray(data.offers)) {
      console.error('Supplier feed response has an invalid shape:', feed.id);
      return { available: false };
    }
    return { available: true, data: data };
  } catch (error) {
    console.error('Supplier feed request failed:', feed.id, error);
    return { available: false };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchCurrencyRates(baseCurrency) {
  const endpoint = 'https://open.er-api.com/v6/latest/' + encodeURIComponent(baseCurrency);
  return cachedJson(endpoint, fxCacheSeconds, function () { return fetchCurrencyRatesUncached(baseCurrency); });
}

async function fetchCurrencyRatesUncached(baseCurrency) {
  const endpoint = 'https://open.er-api.com/v6/latest/' + encodeURIComponent(baseCurrency);
  try {
    const result = await fetch(endpoint, { redirect: 'error' });
    if (!result.ok) throw new Error('Currency rates request returned ' + result.status + '.');
    const data = await result.json();
    if (data.result !== 'success' || !data.rates || typeof data.rates !== 'object') {
      throw new Error('Currency rates response has an invalid shape.');
    }
    return { rates: data.rates, date: data.time_last_update_utc, provider: 'ExchangeRate-API' };
  } catch (error) {
    console.error('Currency conversion rates are unavailable:', error);
    return null;
  }
}

function dateValue(value) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.getTime() : null;
}

async function prices(request, env, origin) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > maximumRequestBytes) {
    return response({ errorCode: 'REQUEST_TOO_LARGE' }, 413, origin, env);
  }

  let body;
  try {
    const text = await request.text();
    if (text.length > maximumRequestBytes) return response({ errorCode: 'REQUEST_TOO_LARGE' }, 413, origin, env);
    body = JSON.parse(text);
  } catch (error) {
    return response({ errorCode: 'INVALID_JSON' }, 400, origin, env);
  }
  if (!validateRequest(body)) return response({ errorCode: 'INVALID_REQUEST' }, 400, origin, env);

  const feeds = parseFeeds(env);
  if (!feeds) {
    console.error('Supplier price feed configuration is invalid.');
    return response({ errorCode: 'PRICE_FEED_CONFIGURATION_INVALID' }, 503, origin, env);
  }

  const matchingFeeds = feeds.filter(function (feed) {
    return body.market === 'worldwide' || feed.market === body.market || feed.market === 'worldwide';
  });
  const fetchedFeeds = await Promise.all(matchingFeeds.map(async function (feed) {
    return { feed: feed, result: await fetchFeed(feed, env) };
  }));
  const sourceCurrencies = new Set();
  fetchedFeeds.forEach(function (entry) {
    if (entry.result.available && entry.feed.currency !== body.currency) sourceCurrencies.add(entry.feed.currency);
  });
  const rateResults = new Map();
  await Promise.all(Array.from(sourceCurrencies).map(async function (currency) {
    rateResults.set(currency, await fetchCurrencyRates(currency));
  }));

  const now = Date.now();
  const results = body.items.map(function (item) {
    const offers = [];
    const quoteRequired = [];
    const unavailable = [];

    fetchedFeeds.forEach(function (entry) {
      const feed = entry.feed;
      if (feed.profileIds.indexOf(item.sectionId) === -1) return;
      if (!entry.result.available) {
        unavailable.push({
          name: feed.name,
          supplierType: feed.supplierType,
          sourceUrl: feed.sourceUrl
        });
        return;
      }

      const offer = entry.result.data.offers.find(function (candidate) {
        return candidate && candidate.sectionId === item.sectionId;
      });
      const priceDate = offer && dateValue(offer.priceDate);
      const validUntil = offer && offer.validUntil ? dateValue(offer.validUntil) : null;
      const policy = frequencyPolicy[feed.frequency || 'daily'];
      // An explicit validUntil always wins; otherwise the supplier's publishing frequency sets the window.
      const withinWindow = validUntil !== null ? validUntil >= now : now - priceDate <= policy.maxAgeMs;
      const freshPrice = offer && Number.isFinite(offer.pricePerKg) && offer.pricePerKg > 0
        && priceDate !== null && priceDate <= now + clockSkewMs
        && withinWindow
        && (!offer.currency || offer.currency === feed.currency)
        && (!offer.productUrl || validHttpsUrl(offer.productUrl));

      if (!freshPrice) {
        quoteRequired.push({
          name: feed.name,
          supplierType: feed.supplierType,
          sourceLabel: feed.sourceLabel || feed.name,
          contactUrl: feed.contactUrl || null
        });
        return;
      }

      const rateInfo = feed.currency === body.currency
        ? { rates: { [body.currency]: 1 }, date: null, provider: null }
        : rateResults.get(feed.currency);
      const exchangeRate = rateInfo && Number(rateInfo.rates[body.currency]);
      if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
        unavailable.push({
          name: feed.name,
          supplierType: feed.supplierType,
          sourceUrl: feed.sourceUrl
        });
        return;
      }
      offers.push({
        supplierName: feed.name,
        supplierType: feed.supplierType,
        market: feed.market,
        currency: body.currency,
        pricePerKg: offer.pricePerKg * exchangeRate,
        originalCurrency: feed.currency,
        originalPricePerKg: offer.pricePerKg,
        exchangeRate: exchangeRate,
        exchangeRateDate: rateInfo.date,
        exchangeRateProvider: rateInfo.provider,
        priceDate: offer.priceDate,
        updateFrequency: feed.frequency || 'daily',
        checkedAt: new Date().toISOString(),
        sourceLabel: feed.sourceLabel || feed.name,
        sourceUrl: feed.sourceUrl,
        productUrl: offer.productUrl || feed.sourceUrl
      });
    });

    offers.sort(function (a, b) { return a.pricePerKg - b.pricePerKg; });
    return {
      sectionId: item.sectionId,
      quantityKg: item.quantityKg,
      offers: offers,
      quoteRequired: quoteRequired,
      unavailable: unavailable
    };
  });

  const firstRate = Array.from(rateResults.values()).find(Boolean);
  const fx = firstRate ? { provider: firstRate.provider, date: firstRate.date } : null;
  return response({ results: results, fx: fx, basis: 'ex-works-per-kg' }, 200, origin, env);
}

export { parseFeeds };

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowedOrigins = String(env.APP_ORIGINS || '').split(',').map(function (value) {
      return value.trim();
    }).filter(Boolean);
    if (!allowedOrigins.length) {
      return response({ errorCode: 'APP_ORIGINS_NOT_CONFIGURED' }, 503, origin, env);
    }
    if (!origin || allowedOrigins.indexOf(origin) === -1) {
      return response({ errorCode: 'ORIGIN_NOT_ALLOWED' }, 403, origin, env);
    }

    if (request.method === 'OPTIONS') return response(null, 204, origin, env);
    const url = new URL(request.url);
    if (url.pathname === '/api/health' && request.method === 'GET') {
      return response({ status: 'ok' }, 200, origin, env);
    }
    if (url.pathname !== '/api/prices' || request.method !== 'POST') {
      return response({ errorCode: 'NOT_FOUND' }, 404, origin, env);
    }
    return prices(request, env, origin);
  }
};
