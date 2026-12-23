# Roadmap to a production site

1. Backup and repository (done: this repo).
2. Split `site/index.html`. Done: project data (texts, credits, covers) now lives in `content/<slug>.json`. Done too: case layouts, picture table and captions in `content/layouts`, `assets.json`, `captions.json`. Next: code into separate files, then images per case folder.
3. Keep originals outside the site; a script makes the web versions.
4. Real URLs per case instead of `#slug`.
5. Per page: title, description, share image, favicon, sitemap, 404.
6. Heavy GIFs to video; performance check on a phone connection.
7. Accessibility pass (keyboard, contrast, reduced motion, alt texts).
8. Static host (Netlify or Cloudflare Pages), own domain, contact form.
