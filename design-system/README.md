# The Kampground

Mechanicsbnurg, IL

## Principles

- Keep design fresh and modern and able to capture next generation campers
- Use provided on scene images only. Do not generate fake images that do not genuinely represent what the visitor will experience

Design

Design for simplicity, and ease of use. The visitor should have no problem being able to complete and confirm a booking.

Accessibility

Fully accessible

## Overview

The Kampground is a 25-acre family campground in Mechanicsburg, Illinois, just east of Springfield, with RV sites, tent camping, rustic cabins and an event hall. The design is quiet: warm paper grounds, dark forest text, five outdoor colors used with care, big serif headlines and real photos.

## 1. Content

### 1.1 Voice

- Write plainly and concretely. Short sentences, real numbers: "5,000 sq ft event hall with stone fireplace".
- Speak to the guest as "you"; the campground is "we".
- Be modest. The site calls itself "a no-frills, family-friendly property where you can unplug, build a fire, and enjoy the simple things."
- Close a paragraph with short commands when it fits: "Build a fire. Cast a line. Make some memories."
- No emoji, no exclamation marks.

### 1.2 Names and casing

| Item | Write it as |
| --- | --- |
| Name | The Kampground, with a K. "The" is part of the name |
| Former name | Nazarene Acres, only when telling the history |
| Headlines | Title case, broken by hand into two lines |
| Hero and photo banner headlines, labels, links, buttons | Uppercase, applied by the style |
| Main action | Book Your Stay |

## 2. Color

| Ground | Text | Secondary | Accent |
| --- | --- | --- | --- |
| `cream` | `forest` | `sage` | `Earthy` |
| `stone` | `forest` | `sage` | `Earthy` |
| `forest` | `light-text` | `light-text-70`, `light-text-60` | `Grains` for labels, bullets and links |
| Photo with scrim | `light-text` | `light-text-80` | None |

- Set `cream` as the page and `stone` for cards and the contact section. Use `forest` for one dark section and the footer.
- The five brand colors are `Earthy`, `Sky`, `Grass`, `Grains` and `Sunset`. All five appear together only in the logo and the 3D icons.
- Elsewhere each has one job: `Earthy` accents light grounds, `Grains` accents `forest`, and `Sunset` fills a button on hover with `forest` text. Keep `Sky` and `Grass` for illustration and large shapes.
- Do not set small text in `Sky`, `Grass` or `Sunset` on `cream` or `stone`; all fall under 4.5:1.
- Do not set `sage` on `forest`.
- Keep `light-text-50` and fainter off text; they miss 4.5:1 on `forest`.
- There is one theme. No dark theme, and no success, warning or error colors are defined.

## 3. Type

| Role | Family | Styles |
| --- | --- | --- |
| Headlines and card titles | DM Serif Display, weight 400 only | `hero-title`, `banner-title`, `section-title`, `card-title` |
| Reading text | Inter | `body`, `body-small`, `about`, `lead` |
| Labels, links, buttons, contact details | JetBrains Mono | `label`, `nav-link`, `button`, `list-item` |

- Set large headlines tight at 0.95 line height. Never bold the serif.
- Open each section with a `label` line, then a `section-title`.
- The four large styles are fluid. Their usage notes give the smallest and largest size.
- Mono is for short strings, not paragraphs.

## 4. Layout and shape

- Center content in `container` with `gutter` on each side. Give sections `space-120` top and bottom, `space-80` on phones.
- Use `space-24` between cards, `space-48` under a section headline, `space-60` between two columns.
- Cards and photos have softly rounded corners (`radius-surface`). Full-width bands stay square. Buttons and the newsletter field are pills (`radius-pill`). Nothing sits in between.
- No card borders and no drop shadows. Separate by ground color.
- Depth goes inward: every photo with rounded corners sinks into the page with `photo-vignette` and `photo-edge`. Wrap the `img` in an element with class `photo`. Nothing is lifted off the page.
- The hero and the photo banner run edge to edge, stay square and take no frame.

## 5. Imagery

- Use real photos of the property from the Photos group: evening light, fire, water, cabins as they are.
- Put a scrim under any text on a photo: `scrim-50` flat, or `scrim-35` to `scrim-50` to `scrim-85` top to bottom in the hero.
- Crop accommodation photos to 16:10 and gallery photos to 1:1.

## 6. Icons and logo

- Lead with the Logo component. It shows the sun setting on the pond, with two cattails on the bank, beside the name in full.
- Keep the mark distinct: no letter K as a symbol, no tent or tipi in the logo, and no yellow, red and black scheme.
- Use the plain logo on light grounds and the `-on-dark` files on `forest` or photos. Never recolor it.
- Show places to stay and things to do with Icon3D: small scenes that turn with the pointer and open. Pair each with a title.
- Use the still images from the Icons group in email, print, and below 96px.
- The older cartoon logo and gold line icons are retired.

## 7. Motion and states

| Behavior | Value |
| --- | --- |
| Color and background hovers | 0.3s |
| Framed photo on hover | Scale 1.05 behind a still frame, 0.5s ease |
| Cards entering the view | Fade and rise 30px, 0.8s ease (`fade-in-up`, then add `visible`) |
| 3D icons | Tilt toward the pointer, open on hover or tap, spin on drag. Still at rest |
| Keyboard focus | 2px solid ring, 3px offset: `forest` on light grounds, `light-text` on dark |
| Reduced motion | All of the above stop; cards show at once |

### 7.1 Corrections to the site's stylesheet

`components/bundle.css` follows the site's `style.css`, then adds these under a marked heading:

| Problem in the site | Correction |
| --- | --- |
| Booking button label is `forest` on `forest` in the scrolled bar and the mobile menu | `light-text` |
| Footer tagline, address and legal line at 3.3:1 to 4.4:1 | `light-text-60`, 5.7:1 |
| Gold labels on `cream` and `stone` at 3.0:1 and 2.6:1 | `Earthy`, 6.0:1 and 5.3:1 |
| Gold hover on contact links | `Earthy` with an underline |
| Card text on `stone-hover` at 4.1:1 | `forest` |
| Newsletter field border at 1.7:1 | `sage`, 5.1:1 |
| No keyboard focus style | The ring above |
| No reduced-motion handling | Motion stops |

Contrast was measured. Screen reader and keyboard behavior on the live site was not tested.

## 8. Not synced

- The detailed specs in the repository are empty files, in both Markdown and PDF: design, technical, requirements, rebrand statement, roadmap, campaign and financials. No guidance comes from them.
- `design-spec.md` holds one rule: do not reuse healthcare or mesh design language.
- The repository has no component library. Components here are the site's own CSS patterns, shown as static previews. The one script is Icon3D, made for this system.
- The compiled React version of the site in `The-Kampground.zip` was not rebuilt. Its extra color, `#d4cfc6`, was left out.
- The previous website's theme (Lato, Droid Serif, gray) was not brought in.
- No booking form, date picker, error or confirmation pattern exists in the source; every booking button links to bookyoursite.com.

## 9. Using these files

| Path | What it is |
| --- | --- |
| `index.html` | The component gallery. Open it from a local copy; it is not on the public site |
| `tokens.css` | Every token as a CSS variable, plus the fonts |
| `tokens.json` | The same tokens as data |
| `components/bundle.css` | Styles for all components; load it after `tokens.css` |
| `components/bundle.js` | The 3D icons, as the `<kg-icon>` element |
| `components/<Name>/` | A preview and usage notes for each component |
| `assets/Logos`, `assets/Icons` | Logo files, and still images of the icons |
| `source/` | Source of the 3D icons. `npm install && npm run build` rebuilds `bundle.js` |

The website uses these files directly: `scripts/vercel-publish.sh` copies the tokens, styles, icons and logos into the published site, so a change here changes the site. Previews take their photos from the repository's `images/` folder.

Fonts are under the SIL Open Font License 1.1. three.js is under the MIT License.
