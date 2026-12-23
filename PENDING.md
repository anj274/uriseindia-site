# URise India website: what's pending

Last updated: 15 Dec 2026

## Where things stand

- **Preview:** https://claude.ai/artifact/ENC47ms3fjiLUnp7E3SW2G
- **Source:** this repository (private), a Hugo static site.
- **Laptop backup:** `C:\My_files\URise_Website`
- **Built:** Home, About Us (4 pages), Events (6 pages incl. Edhita Workshops), Classes, Success Stories, Social Initiative, Get Certified, Press, Contact.
- **Old site:** still on GoDaddy. Don't touch DNS, the domain or GoDaddy hosting until Raghav says go.

## 1. Pages still to build

- [x] Gallery (23 Dec; add photos in `assets/gallery/` + `data/gallery.yaml`)
- [ ] Dance Company: Who are we? and URise for corporates (menu removed 20 Dec at Raghav's request; add it back later)

## 2. Free hosting (to discuss)

Recommended: **Cloudflare Pages**, free plan.

- Works with a **private** GitHub repository. Free GitHub Pages would need the repository to be public.
- Free SSL (https), a global CDN and unlimited bandwidth.
- Every push to GitHub rebuilds the site automatically.
- The domain uriseindia.com can stay where it is registered. Only the DNS records change, on Raghav's go.

Steps when we're ready:

- [ ] Create a free Cloudflare account and connect it to this repository.
- [ ] Set the build: `hugo --minify`, output folder `public`.
- [ ] Check the site on the free `*.pages.dev` address first.
- [ ] Contact form: it currently opens the visitor's email app. Choose a free form service (e.g. Formspree or Web3Forms free tier) or keep it as it is.
- [ ] Domain cutover (on Raghav's go): point uriseindia.com to Cloudflare, then cancel GoDaddy hosting.

## 3. Security (to discuss)

A static site has no login, database or plugins, so most WordPress risks go away. Still worth doing:

- [ ] Turn on two-factor sign-in for Anjana's GitHub and the Cloudflare account.
- [ ] Force https and add security headers (a `_headers` file on Cloudflare).
- [ ] Spam protection on the contact form (Cloudflare Turnstile, free) if we add a form service.
- [ ] Keep the repository private, and add only the people who need it.

## 4. SEO and redirects

- [ ] Page titles and descriptions for every page.
- [ ] Sitemap and robots.txt; submit to Google Search Console.
- [ ] Redirect old WordPress links to the new pages, so Google rankings and shared links keep working.

## 5. Open questions for Raghav

- [ ] Taranga 2024 names, and the "Devaguptapu" spelling.
- [ ] The other 7 success-story numbers.
- [ ] Keep the "Why URise" section?
- [ ] Photo for the Mao testimonial.
- [ ] Kalarpan date, and the "biannually" wording.
- [ ] Are both centre addresses on the Contact page still current?
- [ ] Names of the two dancers in the Edhita photo (for a caption).
- [ ] A sharper photo for Thyagaraja Aradhana banner 1.
- [ ] The bookstore photo has a "get-certified" label in the image itself.
