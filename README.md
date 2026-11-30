# C1rkt Designs — site source

Plain HTML/CSS/JS, built to be hosted for free on GitHub Pages. No build step —
just push these files to a repo and turn on Pages in the repo settings
(Settings → Pages → Deploy from branch → root).

## File structure

```
index.html          homepage
designs.html         all-designs grid with category filter
about.html           about + contact
css/style.css        all styles, shared by every page
js/theme.js          dark/light toggle (loaded on every page)
js/hero.js           homepage hero image swap (index.html only)
js/designs.js        fetches products/ and renders the grid (designs.html only)
products/            one JSON file per product + manifest.json
images/              hero images, favicon, product photos
```

## Adding a new product

Your product-file generator should produce:
1. An image, saved into `images/products/`
2. A JSON metadata file, saved into `products/`

The JSON needs this shape:

```json
{
  "title": "Brush Rest",
  "description": "One short sentence about the product.",
  "price": "18",
  "category": "photography",
  "image": "images/products/brush-rest.jpg"
}
```

- `category` must be exactly one of: `photography`, `mixed-media`, `misc`
- For a not-yet-released design, replace `"price": "18"` with `"comingSoon": true`
- `image` is the path to the file from step 1, relative to the site root

**One manual step your generator doesn't do for you:** open `products/manifest.json`
and add the new file's name to the list. The site has no way to "see" the
`products/` folder on its own (GitHub Pages is just static files, there's no
server listing a directory), so the manifest is the list it reads instead.
If your generator tool can write to this repo directly, it's worth teaching it
to append to `manifest.json` automatically — that's the only remaining manual
step in the whole workflow.

Delete `example-001.json` / `example-002.json` / `example-003.json` (and their
matching `.svg` placeholder images) once you have real products — they're only
there so the grid isn't empty on first load.

## Hero images

`index.html` swaps `images/hero-light.svg` and `images/hero-dark.svg` when the
theme changes. Replace both with real photos — any image format works (jpg,
png, webp), just update the `data-light-src` / `data-dark-src` attributes on
the `<img id="hero-image">` tag in `index.html` to match your new filenames.
A wide image (roughly 16:7) works best; it crops to fit on mobile.

## Theme colors

Both themes' colors are defined once, near the top of `css/style.css`:

```css
:root { --background: ...; --accent: #eb6025; ... }
:root[data-theme="dark"] { --background: ...; --accent: #588ffe; ... }
```

Change a value there and it updates everywhere on the site.

## Contact email

Update the `mailto:` link in `about.html` with your real address.

## Before the market

- [ ] Swap in your real hero images
- [ ] Add your real products and delete the three example ones
- [ ] Set your real email in `about.html`
- [ ] Set your real MakerWorld link in `about.html`
- [ ] Open each page locally (or via Pages once deployed) and click through
      the category cards, the filter chips, and the theme toggle
