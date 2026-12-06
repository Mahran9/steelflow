# Metal Calculator supplier price API

The Cloudflare Worker is the only component allowed to fetch supplier feeds. The app never receives feed URLs, vendor credentials, or other server configuration. The public API accepts exact catalogue profile IDs and returns only valid offers, quote-only suppliers, and unavailable-source statuses.

## What is and is not connected

No supplier feeds are configured in this project yet. The user did not provide supplier URLs, and no public manufacturer or seller feed has been approved for automated use. With no feeds, the comparison screen reports that verified suppliers are not configured; it does not invent prices.

Only supplier-provided JSON feeds are supported by this initial adapter. A public HTML price page or a marketplace requires an individually reviewed adapter and permission under the source site's terms. The worker does not crawl search results, accept URLs from app users, bypass access controls, or scrape arbitrary pages.

## Supplier feed setup

Each configured supplier entry has the following shape:

```json
[
  {
    "id": "supplier-short-id",
    "name": "Supplier's public name",
    "supplierType": "factory",
    "market": "sa-gcc",
    "currency": "SAR",
    "profileIds": ["hea-100", "heb-100"],
    "feedUrl": "https://feeds.supplier.example/prices.json",
    "sourceUrl": "https://supplier.example/price-list",
    "contactUrl": "https://supplier.example/contact",
    "sourceLabel": "Official published price list",
    "frequency": "weekly"
  }
]
```

`frequency` (`daily` default, `weekly` or `monthly`) states how often the supplier publishes. It sets how long a price counts as current (36 hours, 8 days, 35 days) and how long the Worker caches the feed (30 minutes, 6 hours, 24 hours). An explicit `validUntil` in the feed always overrides this window.

Allowed `supplierType` values are `factory`, `manufacturer_store`, `authorized_distributor`, and `marketplace`. Allowed markets are `sa-gcc`, `europe`, `us`, `china`, and `worldwide`. A marketplace entry must identify the seller in `name`. `profileIds` must use exact IDs from `catalog.js`; unsupported or approximate matches are not shown as offers.

The configured JSON feed must return an `offers` array matching [feed.schema.json](./feed.schema.json). Each price is in the supplier's currency and must be normalized by the source adapter to `pricePerKg`. A price is treated as current when its `validUntil` is in the future, or, if there is none, when its `priceDate` is inside the window for the supplier's `frequency`. Otherwise the supplier is shown as quote-required, not as a current price.

Set `APP_ORIGINS` to the exact deployed web origin plus the Capacitor origins, and `PRICE_FEED_HOSTS` to the exact feed hostnames. The worker rejects unlisted origins, feed hosts and redirects. Store the supplier configuration as a Worker secret:

```powershell
npx wrangler secret put SUPPLIER_PRICE_FEEDS --config api/wrangler.toml
npm run deploy:prices
```

Configure `window.METAL_CALCULATOR_PRICE_API_URL` in [price-config.js](../price-config.js) with the deployed Worker origin. This value is public; do not put credentials or feed URLs in that file. Supplier URLs and feed access remain server-side.

Price conversion uses the public ExchangeRate-API endpoint and includes its provider and update date in each converted offer. Conversion is for comparison only; it is not a bank or settlement quote. Shipping, duties and taxes are excluded from the ex-works per-kg basis unless a source explicitly states otherwise.

## Caching and abuse protection

Feed responses and exchange rates are cached with the Cloudflare Cache API, so repeated app requests do not hit suppliers or the rate provider each time. The Origin check only protects browsers; any script can fake the header. Add a Cloudflare rate-limiting rule for `/api/prices` (for example 30 requests per minute per IP) in the dashboard.

## Which suppliers can be connected

Research on 15 November 2026 found no manufacturer that publishes a machine-readable price list with permission for automated use. What exists is: trader and aggregator web pages (no terms, inconsistent dates, apparent errors), paid market-intelligence sites (SteelOrbis, SMM, Eurometal) whose terms restrict reuse, and licensed commodity APIs that carry only benchmark indices such as US HRC per tonne, not section prices. None is connected, because showing them as supplier offers would be wrong. To connect a real factory or distributor, ask them for a JSON feed in the format above or written permission to read their price page, then add one entry to `SUPPLIER_PRICE_FEEDS`.

## Local checks

Run `npm run test:prices` from the app folder with Node.js 22.12 or newer.

The Worker returns an empty supplier result set until feeds are configured. Its tests use mocked responses and do not produce or publish real price data.
