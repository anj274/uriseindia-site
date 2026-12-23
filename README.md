# URise India Foundation – static site (Hugo)

- Build: `hugo --minify` (Hugo extended 0.152.2, pinned; Hugo 0.156+ removed `.Site.Data`). Output in `public/`.
- Deploy: pushing to `main` runs `.github/workflows/pages.yml`, which builds for https://uriseindia.com/ and publishes to GitHub Pages. Links are root-relative, so the site must be served from the domain root. `static/CNAME` sets the custom domain.
- Local preview: `hugo server`.
- Home page text lives in `data/home.yaml`; menu in `hugo.toml`; styles in `assets/css/site.css` (palette variables at the top, to swap for the new logo's colours).
- Cache busting: CSS and JS are built from `assets/` with a content hash in the filename, so each change gets a new URL. Keep scripts in `assets/js/`, not `static/`.
- Images: `static/img/` (current ones are crops of old-site screenshots; replace with originals when supplied).
- `preview-home.html` is a single-file preview (images inlined) used for the shared preview link.
- Gallery: image files in `assets/gallery/`; order and hover write-ups in `data/gallery.yaml`; top photo is `assets/gallery-hero.webp`.
