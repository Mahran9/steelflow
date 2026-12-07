# Metal Calculator

Metal Calculator is an offline-friendly metal section weight calculator and a supplier-price comparison shell. It opens in the browser's language (Arabic if the device is Arabic, otherwise English), and the price page picks a display currency from the chosen market. It is a utility, not a quotation or purchasing service.

## What works

- Calculates theoretical weights for carbon steel, 304/316 stainless, 6061 aluminium, C110 copper, phosphor bronze, brass and cast iron.
- Includes a searchable catalogue of European I/H/UPN profiles, HEM, Saudi rebar sizes, equal/unequal angles, T sections, square/rectangular hollow sections and NPS pipe schedules.
- Provides a browsable reference table and side-by-side comparison for published or calculated section properties. Values unavailable from the referenced table are shown as missing rather than estimated.
- Reports indicative exposed surface area when the section outline is available, and keeps manufacturer tolerance and theoretical-geometry caveats visible.
- Provides favorites, recent sections, saved-item editing, Metric (SI) and U.S. customary unit conversion, dark mode and mobile-friendly controls.
- Includes a supplier comparison page for selected profiles, markets, quantity and display currency.
- Can be packaged as Android and iOS projects using Capacitor.

## Releasing

See [RELEASE.md](RELEASE.md) for the step-by-step web, Google Play and App Store release guide.

The web app deploys automatically: every push to `main` runs Cloudflare Workers Builds (`npm run build`, then
`npx wrangler deploy` with `wrangler.jsonc`) and publishes `www/` to https://shiny-lab-9d4e.steelflow.workers.dev.

## Price comparison status

Prices you enter yourself (saved on the device, exportable as CSV) work without any server and are always labelled as your own entries. The comparison interface and a Cloudflare Worker API for live feeds are also included, but **no live supplier is connected yet**. No real-time supplier prices are available until each source is verified, an allowed machine-readable feed is configured, and the API is deployed. The app deliberately shows no invented/demo prices.

The initial API adapter supports supplier-provided JSON feeds only. HTML sites, marketplaces, and distributors need individual source review and, where permitted, a dedicated adapter. A marketplace offer identifies its seller; a distributor is not described as a factory. Offers include the listed seller, price date, source link, currency-conversion date and ex-works per-kg basis when these fields are provided. Expired or stale prices are not presented as current.

See [api/README.md](api/README.md) for feed format, configuration and deployment. The API endpoint is intentionally blank in [price-config.js](price-config.js) until deployment.

Saved manual prices are entered per tonne. Existing saved amounts are migrated on first load: values at or above 100 are treated as per-tonne entries (typical steel price ranges); smaller legacy values are interpreted as per-kg entries and converted to an equivalent per-tonne display. CSV import accepts both the older pricePerKg column and the new pricePerTonne column.

## Run the PWA

Serve this folder over HTTPS or localhost (service workers do not run from ordinary `file://` URLs), then open `index.html`. Install it using the browser's install action where supported.

## Build the mobile release projects

Requires Node.js 22.12 or newer. Android additionally requires Android Studio, a supported JDK and Android SDK. iOS requires macOS and Xcode; it cannot be built or signed on Windows.

```powershell
npm install
npm run build:web
npm run cap:add:android
# On macOS, instead or additionally:
npm run cap:add:ios
```

After adding a platform, sync web changes and open the native IDE:

```powershell
npm run cap:sync
npm run cap:open:android
# On macOS:
npm run cap:open:ios
```

The default app identifier in [capacitor.config.json](capacitor.config.json) is `com.metalcalculator.app`. Before release, replace it with an identifier owned by the publisher. Store publishing also requires developer accounts, signing credentials, store artwork/screenshots, privacy and support URLs, and completed store declarations. This source project does not include signing keys or those publisher-specific materials; adding Capacitor does not itself create a signed store submission.

An opaque 1024x1024 app icon is provided at [icons/app-icon-1024.png](icons/app-icon-1024.png). Assign it in the Android and iOS native icon asset catalogs after generating the platform projects. Screenshots, privacy/support URLs and publisher-specific store declarations still need to be supplied.

## Checks

```powershell
npm install
npm test            # calculator + price Worker
npm run test:calc   # calculator and catalogue only
npm run test:prices # Worker only
```

This runs the Worker tests with mocked supplier and exchange-rate responses. It verifies source matching, stale-price handling, currency conversion, empty-source behavior and origin validation. These tests do not represent live connected supplier data.
