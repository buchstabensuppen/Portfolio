# Stephanie Lüscher — portfolio

"Small by design." Black on white, Helvetica-style type, sharp corners, no shadows, no gradients. The dot is the identity.

## Structure

- `content/`   one JSON file per project (texts, credits, cover, tags) plus `_order.json` for the order on the home page. `content/layouts/<slug>.json` is the page layout of a case (blocks in order), `assets.json` the picture table, `captions.json` the picture names. Edit here.
- `build/`   `node build/make-projects.js` turns `content/` into `site/projects.js` and `site/cases.js`. Run it after every content change.
- `site/`   the website (static: `index.html` plus css/js, generated `projects.js`, `just/` and `media/` for images and films)
- `docs/DECISIONS.md`   rules that apply to the whole site (spacing, hover, end of case, images)
- `docs/BACKLOG.md`   what is open, per case and for going live
- `docs/ROADMAP.md`   the way from artifact to production site

## Working rules

- Change the live site and the design system together.
- Every uploaded image is resized before it goes in.
- Nothing is invented: texts, credits and projects come from Stephanie.
