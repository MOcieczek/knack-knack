# Knack knack, puk puk

A quiet touch book for a toddler, in Swedish and Polish. One thing per page, hand-painted look, works offline. Twelve pages, from the door to the sun and moon.

- `public/paint.js` paint, texture and lettering
- `public/art.js` the pictures
- `public/sound.js` the sounds, all generated
- `public/pages.js` the pages and page turning
- `public/sw.js` offline copy. Raise the number in `C` with every release, or devices keep the old version
- `icon.mjs` draws the app icon at build time

Run `npm install && npm run build`, then serve `public/`.
