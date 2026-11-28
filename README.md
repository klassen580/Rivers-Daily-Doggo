# River's Daily Doggo

A kids' web app: a daily dog newspaper, a Puppy World to explore, a virtual pet, art, a photo album,
games, and **Money Monsters** (a savings game). It is plain HTML with no build step and no server code.

## Open it

- Open the website in Safari or Chrome. To install it, use **Share > Add to Home Screen** (iPad/iPhone)
  or the browser's **Install app** option.
- To try it on your computer, serve the folder and open the address it prints:
  `python3 -m http.server 8000` then go to `http://localhost:8000/`.
  (Opening `index.html` straight from disk mostly works, but offline mode needs a web server.)

## What's where

| File | What it is |
| --- | --- |
| `index.html` | The whole app (pages, styles and code in one file) |
| `money-monsters.html` | Money Monsters, shown inside the app's Bank. Shared with another app, see CLAUDE.md |
| `money-monsters-config.js` | River's settings for Money Monsters (name, save keys, starting numbers) |
| `sw.js` | The offline helper (service worker) |
| `manifest.webmanifest` | App name, colours and icons for installing |
| `icons/`, `images/` | App icons and pictures |
| `scripts/` | Checks that run automatically on GitHub (see below) |

## Offline

The first visit saves the app, Money Monsters and all the pictures on the device (`sw.js`), so it
opens with no internet after that. New dog photos and fonts need a connection. When online, the app
checks for a newer version each time it opens.

## Saved progress

Everything is saved in the browser on the device (localStorage). Nothing is sent anywhere. Clearing
the browser's website data erases it, so use the backup buttons in the app now and then.

## Checks

Every push runs `.github/workflows/check.yml`: it checks that every file the offline helper needs
exists, and opens the app and Money Monsters in a real browser to make sure there are no errors.
To run them yourself:

```sh
node scripts/check-sw-precache.js
bash scripts/check-money-monsters.sh
npm i --no-save playwright && npx playwright install chromium && node scripts/smoke-test.js
```
