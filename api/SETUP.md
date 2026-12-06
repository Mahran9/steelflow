# Connect live supplier prices (about 20 minutes, once you have a supplier feed)

You need three things the app cannot create for you: a free Cloudflare account, your real site domain, and at least one supplier that gives you a JSON price feed (or written permission to read their price page).

1. `npm install`
2. `npx wrangler login` (opens the browser to sign in to Cloudflare).
3. Edit `api/wrangler.toml`: set `APP_ORIGINS` to your real site, e.g. `https://metal-calculator.pages.dev,https://localhost,capacitor://localhost`, and `PRICE_FEED_HOSTS` to the supplier's feed host name, e.g. `feeds.supplier.com`.
4. Copy `api/suppliers.example.json` to `api/suppliers.json` (it is git-ignored) and fill in the real supplier details. `frequency` is `daily`, `weekly` or `monthly`. `profileIds` are the exact catalogue ids (for example `hea-200`; decimals use a dash, `hw-125x125x6-5x9`).
5. Test the feed before going live: `npm run feeds:check -- api/suppliers.json`. It prints OK, STALE or UNREACHABLE per section.
6. Store the supplier list as a secret: `npx wrangler secret put SUPPLIER_PRICE_FEEDS --config api/wrangler.toml`, then paste the whole content of `api/suppliers.json`.
7. `npm run deploy:prices`. Wrangler prints the Worker address, e.g. `https://metal-calculator-price-api.YOURNAME.workers.dev`.
8. Put that address in `price-config.js` (`window.METAL_CALCULATOR_PRICE_API_URL = '...'`), run `npm run build:web`, and upload `www` again.
9. In the Cloudflare dashboard add a rate-limiting rule for `/api/prices` (about 30 requests per minute per IP).

Then `npm run check:release` shows the price warnings as resolved.
