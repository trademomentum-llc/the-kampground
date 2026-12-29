---
title: Publishing
type: operation
created: 2026-12-29
updated: 2026-12-29
sources:
  - code: scripts/vercel-publish.sh
  - code: vercel.json
  - code: .vercelignore
verified_at: bfacada
---

# Publishing

| Push to | Result |
| --- | --- |
| `main` | Production, at the root of https://the-kampground.vercel.app |
| Any other branch | A private preview address |

Vercel runs `scripts/vercel-publish.sh`, which builds `dist/` from `site/` and `design-system/`. It stops if the page points at a missing file.

To look at the site locally: `sh scripts/vercel-publish.sh && python3 -m http.server 8000 -d dist`.

> ⚠️ `vercel.json` sends any unknown address to the home page, except under `/assets/` and `/images/`. A mistyped page address therefore shows the home page, not an error.

> ⚠️ `The-Kampground/` and `The-Kampground.zip` hold the earlier site. They are kept for reference and are not published. The page itself is described in [[website]].
