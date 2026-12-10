# Chisako Mikami site (design sample)

Unofficial design proposal for https://www.mikamichisako.net/ by Silver Fox Production ATL, Inc.
Japanese and English versions. Static HTML, CSS and JavaScript. No build tools needed to view.

## Structure
- `index.html`, `news/`, `profile/`, `release/`, `live/`, `video/`, `media/`, `contact/` (Japanese)
- `en/...` the same pages in English
- `assets/style.css`, `assets/app.js` (shared card component), `assets/favicon.svg`
- `src/data.js` all content, `src/build.js` the page generator

## How to update
1. Edit text in `src/data.js` (add an `img` path to an item to show a photo in its card and its enlarged view).
2. Run `node src/build.js` to regenerate every page. CSS and JS links get a version hash automatically, so browsers fetch the latest files.
3. Commit and push. GitHub Pages redeploys.

## Notes
- Proposal site: `noindex` and `robots.txt` block search engines. Remove both when it goes live, and update canonical, hreflang and OGP to the real domain.
- The contact form is a sample and is not connected to an inbox.
- Photos in `assets/img/` were taken from the current site (hero, cover art, flyers). Most posts only publish 240x170 thumbnails, so those show at near native size over a blurred backdrop. Confirm usage rights before launch. No logo is included.
- The current site contains injected spam text and a hidden link to an unrelated site. None of it was copied.
