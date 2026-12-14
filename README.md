# kkshatriya.in

Static copy of the KKshatriya Gurukul website (www.kkshatriya.in), hosted on GitHub Pages.
It was made from the old WordPress site on Bluehost in December 2026. Every page is a plain
HTML file and all images, styles, fonts and scripts are stored in this repository, so nothing
depends on the old host.

## Folder layout

- `index.html` is the home page. Every other page lives in its own folder as `index.html`
  (for example `about/index.html` is https://www.kkshatriya.in/about/), so the old URLs keep working.
- `wp-content/`, `wp-includes/` hold the images, theme styles and scripts copied from WordPress.
- `_ext/` holds files that the old site loaded from other servers (WordPress CDN, Google Fonts).
- `assets/static-site.js` replaces the features that needed a server (see below).
- `CNAME` tells GitHub Pages the site's domain. `.nojekyll` makes GitHub serve the `_ext` folder as is.

## What changed from the WordPress site

The old site used server features that a static site can't run. They now work like this:

| Feature on the old site | On the static site |
| --- | --- |
| Contact forms (Contact Form 7) | Clicking **Send** opens the visitor's email app with a message to ranjit@beywise.com, filled in with what they typed. |
| Search box | Opens a Google search limited to kkshatriya.in. |
| Blog comments and product reviews | The form is replaced by a "Comments are closed" note. Existing comments still show. |
| Shop "Add to cart", cart, checkout, my account | Cart, Checkout and My account are removed from the menu. "Add to cart" buttons are now "Order Now" and go to the Contact page, which shows the phone number, email and a location map. No online payment. |
| WordPress.com stats tracking | Removed. |

One small script fix: `wp-content/themes/fitness-hub/assets/js/fitness-hub-custom.js` now starts
the home page image slider even when the page loads very fast (on a fast host the original code
could miss the page "load" event and show a black banner).

## Editing the site

Open the page's `index.html` on GitHub, click the pencil icon, change the text, and commit.
The live site updates about a minute later. Pictures go in `wp-content/uploads/`.

To preview on your own computer, run this in the folder and open http://localhost:8000:

```
python -m http.server 8000
```

## Editing with an AI assistant

See [AI-EDITING-PROMPT.md](AI-EDITING-PROMPT.md) for a ready-made prompt to paste into ChatGPT, Gemini or Claude.
