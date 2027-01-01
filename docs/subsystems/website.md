---
title: Website
type: subsystem
created: 2026-12-29
updated: 2026-12-29
sources:
  - code: site/index.html
  - code: site/site.css
  - code: site/site.js
  - code: design-system/components/bundle.css
  - code: design-system/tokens.css
verified_at: e0ec461
---

# Website

One static page. `site/` holds the page, its own styles, a small script and the photos. Colors, fonts, component styles, logos and 3D icons come from `design-system/`; its rules are in `design-system/README.md`. How the two are joined and shipped is in [[publishing]].

Edit `site/index.html` for words and photos, `site/site.css` for this page's layout, and `design-system/` for anything that belongs to the brand.

> ⚠️ A change to `design-system/tokens.css`, `bundle.css` or `bundle.js` changes the live site. It is not only reference material.

> ⚠️ The booking address appears five times in `site/index.html`. Change all five together. It currently forwards to a ReserveAmerica page that does not show the campground's listing; the owner is choosing what replaces it.

> ⚠️ Cards with `fade-in-up` start invisible and are revealed by `site/site.js`. `site/site.css` shows them when scripts are off; keep that rule.

> ⚠️ Paths in `site/index.html` start with `/assets/` or `/images/`. Those folders exist only after the publish script runs, so opening the file directly shows an unstyled page.

> ⚠️ Every photo with rounded corners sits in an element with class `photo`, which draws the frame and the vignette. An `img` on its own stays square and flat. The hero and the fishing banner are full-width and square on purpose.

## Left out on purpose

- The newsletter form in the earlier version thanked the visitor and discarded the address. Do not bring it back without a mailing service behind it.
- The guest quotes in the earlier version had no names or source. Add reviews only when they can be traced to a guest.
- Footer text for a privacy policy and terms, because neither page exists.
