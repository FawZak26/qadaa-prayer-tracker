# Qadaa prayer tracker

Tracks missed (qadaa) prayers: separate counters for Fajr, Dhuhr, Asr, Maghrib and Isha plus a total. Sign in with Google; each person's counts are private and sync across devices. English and Arabic.

Live site: https://qadaa-prayer-tracker.web.app (the old missed-prayers-5d639.web.app address redirects here; it must stay deployed because it serves the Google sign-in handler)

## Files
- `public/index.html` – the whole app (HTML, CSS, JS)
- `public/firebase-config.js` – Firebase web config (public by design)
- `firestore.rules` – each signed-in user can read/write only `users/{their uid}/...`
- `firebase.json`, `.firebaserc` – Firebase Hosting / Firestore setup for project `missed-prayers-5d639`
- `claude-artifact-version.html` – the same app as a claude.ai artifact (saves to the claude.ai account instead of Firebase)

## Deploy
```
npm i -g firebase-tools   # already installed in Google Cloud Shell
firebase deploy --only hosting,firestore:rules --project missed-prayers-5d639
```
