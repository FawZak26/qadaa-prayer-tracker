<img src="docs/logo.svg" alt="" width="72">

# Qadaa Prayer Tracker

Tracks missed (qadaa) prayers: separate counters for Fajr, Dhuhr, Asr, Maghrib and Isha plus a total, a daily goal (1 or 2), and English/Arabic.

Live site: https://qadaa-prayer-tracker.pages.dev/ (Cloudflare Pages, from the `docs/` folder of `main`).

## Where data lives
- **No sign-in needed.** Counts are always saved in the browser (localStorage key `qadaa-data`).
- **Optional Google sign-in** syncs them to a hidden `appDataFolder` file (`qadaa.json`) in the user's own Google Drive (scope `drive.appdata`, plus `email` to show the account). There is no server or database; the site owner never holds anyone's counts.
- Sign-in uses Google's OAuth 2.0 token flow by redirect (no popups). OAuth client: project `missed-prayers-5d639`, origin `https://qadaa-prayer-tracker.pages.dev`, redirect URI `https://qadaa-prayer-tracker.pages.dev/`.
- When a device that has its own counts signs in to an account whose Drive already has different counts, the user picks which to keep. After that, the newest change wins.

## Files
- `docs/index.html` – the page and its styles. Raise the `build` meta tag with every release
- `docs/app.js` – all the code; `docs/boot.js` – the few lines that run before the first paint
- `docs/fonts/` – the fonts, served from the site itself
- `docs/_headers` – security headers. Scripts written inside a page are blocked, so code goes in the `.js` files; a new outside address has to be added to `connect-src`
- `docs/logo.svg`, `favicon.*`, `icon-*.png`, `apple-touch-icon.png`, `og.png` – the logo (also used by the phone app), in the sizes browsers and phones ask for
- `docs/privacy.html` – privacy policy (EN + AR), linked from the Google consent screen
- `public/`, `firebase.json` – the old Firebase addresses (qadaa-prayer-tracker.web.app, missed-prayers-5d639.web.app), unused
- `claude-artifact-version.html` – an older copy that runs as a claude.ai artifact

## Deploy
Push to `main`; Cloudflare Pages publishes `docs/` within about a minute. `docs/_headers` also turns off long browser caching (except for fonts).
