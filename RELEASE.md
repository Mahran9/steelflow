# Metal Calculator release guide

## Release check
Run `npm run check:release` (web) or `npm run check:store` (Google Play / App Store). It lists blockers and warnings, for example a missing support email, the default `appId`, missing icons, or placeholder values in `api/wrangler.toml`. Live prices are optional, so those items are warnings only.

## 0. Before anything (2 minutes)
1. Open `app-config.js` and set `supportEmail` to your support address. It enables the footer "Contact us" link and the contact line in `privacy.html`. Leave it empty to hide both. Stores require a working support contact.
2. Optional: add a font file (WOFF2) in `fonts/` and an `@font-face` rule in `styles.css`. Without it the app uses the device's system font. Do not link fonts from Google; the CSP blocks it on purpose.
3. `npm install`, then `npm test`. Everything must pass.

## 1. Publish the web app (PWA) — recommended first release
```powershell
npm run build:web      # creates www/ (includes the security headers file)
```
Upload the contents of `www/` to any HTTPS static host. Cloudflare Pages and Netlify read the included `_headers` file automatically; on other hosts, copy those headers into the host's configuration. Requirements: HTTPS, and `service-worker.js` served from the site root.

After upload, check on a real phone: open the site, switch language, calculate HEA 200 at 6 m (253.8 kg), then use "Install app" (Android) or Share > Add to Home Screen (iOS) and test once in airplane mode.

## 2. Supplier prices
- Works now without any server: the user enters supplier prices on the Prices page (saved on the device, exportable as CSV).
- Live prices need a supplier that provides a JSON feed or written permission. See `api/README.md`. Until then leave `price-config.js` empty.

## 3. Google Play (Android)
1. Change `appId` in `capacitor.config.json` to an identifier owned by your publisher, such as `sa.com.yourcompany.metalcalculator`.
2. `npm run cap:add:android`, then `npm run cap:open:android`.
3. Android Studio: set the launcher icon from `icons/app-icon-1024.png` (Image Asset > Foreground/Background), increase `versionCode`, create a release keystore, build an Android App Bundle.
4. Play Console (one-time developer fee): privacy policy URL = `https://YOUR_DOMAIN/privacy.html`, Data safety = "no data collected", content rating questionnaire, screenshots (phone, at least 2), short and full description, support email.
5. If the native app shows a blank page or a console message about Content-Security-Policy, check the `<meta http-equiv="Content-Security-Policy">` in `index.html` and `prices.html` and allow the origin named in the message.

## 4. App Store (iOS) — needs a Mac with Xcode and a paid Apple developer account
1. Same `appId` change, then `npm run cap:add:ios`, `npm run cap:open:ios`.
2. Assign the icon (`app-icon-1024.png`) in Assets, set signing team, bundle version.
3. Privacy: "Data not collected". Add the privacy policy and support URLs.
4. Risk: Apple may reject apps that are only a website in a wrapper (guideline 4.2). The offline use, saved calculations, share/copy and local supplier prices help, but consider adding a native feature (for example sharing a PDF) before submitting.

## 5. Store listing text (starting point)
- Title: Metal Calculator — حاسبة أوزان المعادن
- Short: Metal beam, plate, pipe and rebar weights. Works offline.
- Keywords: metal weight, HEA, IPE, rebar, plate, pipe, حديد، أوزان

## 6. Known limits to tell users
- Weights are theoretical (7,850 kg/m³). Hollow sections include standard EN 10219 corner radii; angles and channels do not. Not for structural design.
- Supplier prices are only those the user entered; they are never converted between currencies.

## 7. Test APK without Android Studio
Push this folder to a GitHub repository (branch `main`). Open the **Actions** tab, choose "Build Android APK (debug)", press **Run workflow**. When it finishes, download `Metal Calculator-debug-apk` from the run page, unzip it and copy `app-debug.apk` to the phone. Allow "Install unknown apps" for the app you open it from. This is a debug-signed test build with the default Capacitor icon; it is not for the store (use section 3 for a signed release).
