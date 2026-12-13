# Qadaa Prayer Tracker

Tracks missed (qadaa) prayers: separate counters for Fajr, Dhuhr, Asr, Maghrib and Isha plus a total, a daily goal (1 or 2), and English/Arabic.

Live site: https://fawzak26.github.io/qadaa-prayer-tracker/ (GitHub Pages, from the `docs/` folder of `main`).

## Where data lives
- **No sign-in needed.** Counts are always saved in the browser (localStorage key `qadaa-data`).
- **Optional Google sign-in** syncs them to a hidden `appDataFolder` file (`qadaa.json`) in the user's own Google Drive (scope `drive.appdata`, plus `email` to show the account). There is no server or database; the site owner never holds anyone's counts.
- Sign-in uses Google's OAuth 2.0 token flow by redirect (no popups). OAuth client: project `missed-prayers-5d639`, origin `https://fawzak26.github.io`, redirect URI `https://fawzak26.github.io/qadaa-prayer-tracker/`.
- When a device that has its own counts signs in to an account whose Drive already has different counts, the user picks which to keep. After that, the newest change wins.

## Files
- `docs/index.html` – the whole app (HTML, CSS, JS)
- `docs/privacy.html` – privacy policy (EN + AR), linked from the Google consent screen
- `public/`, `firebase.json` – the old Firebase addresses (qadaa-prayer-tracker.web.app, missed-prayers-5d639.web.app), which now 301-redirect to GitHub Pages
- `claude-artifact-version.html` – an older copy that runs as a claude.ai artifact

## Deploy
Push to `main`; GitHub Pages publishes `docs/`. The Firebase redirect only needs deploying once:
```
firebase deploy --only hosting --project missed-prayers-5d639
```
