# Cinephiles V2 — Updated build

## Included
- Original Cinephiles V2 dark-and-gold visual identity retained.
- Full 86-film collection (Godfather trilogy counted as three separate films).
- Search across title, year, director and genres; dynamically generated genre filters; sorting.
- Film detail dialogs, local 1–10 ratings, personal reviews and watchlist saved on this device.
- Sign-in / create-account interface included.

## Important: sign-in status
The sign-in screen is currently a front-end interface only. Real account creation and secure sign-in are **not active** until you create a Firebase project and add its web configuration. This build deliberately does not store passwords or pretend that a login succeeded. Ratings, reviews and watchlist currently use this browser/device's local storage and do not sync between devices.

## Files
- `index.html` — page structure and dialogs
- `style.css` — original design and responsive styling
- `script.js` — 86 films and interactions
- `movies-data.json` — readable copy of the film data

## Run
Extract the ZIP, open the `cinephiles-v2` folder in TrebEdit, and preview `index.html`.

## Poster note
The five original V2 poster links are retained. The remaining films start with designed title-art fallbacks, then the site attempts to retrieve matching page-thumbnail artwork from Wikipedia. These thumbnails are not guaranteed to be official theatrical posters.


## Movie poster loading
The original five selected TMDB posters are preserved. For the remaining films, the site now looks up available page-thumbnail artwork through Wikipedia's public API, first by exact title and then by a title-and-year search and caches successful image URLs on the device. An internet connection is required for this first lookup. If a film has no suitable Wikipedia page thumbnail, the designed title artwork remains as a fallback. This avoids pretending every fallback is an official poster.


Poster loading note: The five supplied TMDB poster URLs are used directly. For the remaining films, the site attempts to retrieve the lead image from the matching English Wikipedia film article and accepts it only when the article identifies the requested film/year and the image is portrait-oriented. This requires an internet connection; if no matching portrait image is available, the designed title fallback remains visible rather than showing an unrelated image.


## Firebase authentication setup
- Email/Password authentication must be enabled in Firebase Authentication.
- The web app config is in `firebase-config.js`.
- Upload the complete `cinephiles-v2` folder to your web host; keep all files together.
- Authentication requires an internet connection and the Firebase SDK CDN.
- In Firebase Console > Authentication > Settings > Authorized domains, add the domain where the site is hosted (for example, your GitHub Pages hostname).
- Ratings, reviews and watchlist still use this browser/device's local storage; account sign-in does not sync them across devices.
