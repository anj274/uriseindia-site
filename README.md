# URise India Foundation – static site (Hugo)

- Build: `hugo --minify` (Hugo extended 0.140+). Output in `public/`.
- Local preview: `hugo server`.
- Home page text lives in `data/home.yaml`; menu in `hugo.toml`; styles in `assets/css/site.css` (palette variables at the top, to swap for the new logo's colours).
- Images: `static/img/` (current ones are crops of old-site screenshots; replace with originals when supplied).
- `preview-home.html` is a single-file preview (images inlined) used for the shared preview link.
