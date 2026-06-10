# Sagebeet Website

Boutique yacht catering and private chef studio. Six-page responsive static site.

## Pages
- `index.html` - Home (banner slider, animated)
- `about.html` - About
- `services.html` - Services
- `experiences.html` - Experiences & Menus
- `faq.html` - FAQ
- `contact.html` - Contact (form wired to Web3Forms)

## Assets
- `assets/logo.svg` - logo for light backgrounds
- `assets/logo-light.svg` - cream logo for dark backgrounds
- `assets/favicon.png`, `favicon-192.png`, `apple-touch-icon.png` - favicons
- `assets/og-*.png` - Open Graph / social share images (one per page)
- `styles.css`, `script.js` - standalone copies (already inlined into each page)

## Running locally
Open any `.html` file in a browser. Pages are self-styled, so they work on their own.
An internet connection is used for Google Fonts and the Pexels banner photos.

## Make it fully self-contained (optional)
The stock photos load from Pexels. To download them into `assets/` and switch the
pages to local copies, run once on a machine with internet:

    python3 localize_images.py

## Before launch - things to replace
- Email `hello@sagebeet.com`, phone `+1 (305) 555-0142`, and the domain `sagebeet.com`
- The OG image and canonical tags use absolute `https://www.sagebeet.com/...` URLs;
  update them if you deploy to a different domain.
- The Pexels photos are free for commercial use; swap in your own photography anytime.

## Contact form
The contact form posts to Web3Forms (no backend needed). The access key is already
set in `contact.html`. Submissions arrive at the email tied to that Web3Forms key.

## SEO
Each page has a unique title, meta description, canonical, Open Graph + Twitter tags,
and JSON-LD structured data (FoodEstablishment on Home, FAQPage on FAQ).
`sitemap.xml` and `robots.txt` are included.
