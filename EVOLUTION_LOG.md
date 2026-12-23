# Branchstone evolution log

Dated product-level outcomes. Git history holds the detail; this file does not record test counts, review runs, or screenshots.

## 2026-07-19 — Carried Ground archive rebuild

- Rebuilt the portfolio as a React/Vite multi-page application with localized prerendered HTML and progressive hydration.
- Home became a native vertical Stay experience; Gallery the complete living material archive.
- Canonical EN and `/uk/` routes, deep-linked works, filters, saved works, modal history and focus, and honest email/clipboard inquiry handoffs.
- Existing English `.html` routes, legacy language queries, artwork aliases, and theme/language/saved-work/inquiry/commission storage stayed compatible.

## 2026-07-20 — Natural Home edge, Eroded Vault desktop, supporting pages

- One natural mobile geological edge replaced layered material pieces; desktop gained the asymmetric Eroded Vault overhang. The frame belongs to the introductory July Pines state only.
- Gallery, Practice, Commission, Contact, the site index, and 404 received separate desktop compositions using real imagery.
- Publishing became an atomic current asset generation plus exactly one previous generation for cached-HTML safety.

## 2026-07-25 — Professional information architecture

- Primary routes became Works, Exhibitions, Practice, and Contact for galleries, curators, collectors, and juries; Commission moved to a secondary studio link.
- A bilingual Exhibitions route owns the two exhibitions and three press records. Practice exposes Statement, Biography, and Method directly.

## 2026-07-29 — Mobile archive

- Below 760 px Gallery became a scan-first semantic index with native filters, full-composition previews, immediate modal details, and adjacent-work navigation; the Stay stream remains from 760 px.
- Deterministic bounded WebP derivatives for all 32 artwork masters and the mobile environmental surfaces; the masters are unchanged.
- Index → Saved works became nested browser-history layers. Image loading gained bounded recovery with retry. Filters stay disabled until URL-derived state is ready.
- Measured on the release profile: Gallery mobile LCP 1.79 s, CLS 0.092; desktop LCP 2.18 s.

## 2026-08-09 — Touch targets and reflow

- A global 44×44 px minimum for buttons, inputs, selects, and action links; safe-area insets and relative sizing for 200% text reflow.

## 2026-10-30 — Accessibility audit

- Fixed Paper-theme contrast (Home Index control, muted text, Contact hero eyebrow) and Soil mineral labels on surfaces; all visible text now meets AA in both themes.
- Focus rings are visible on every surface in both themes, and a sticky-header scroll padding keeps focused controls uncovered on mobile.
- Accessible names now contain their visible labels; decorative numerals are hidden from assistive technology.

## 2026-10-30 — Repository cleanup and layered architecture

- `src/` is layered as content → domain → platform → app → features → pages with an enforced dependency rule. Bilingual copy moved out of components into `content/copy`, pure rules into `domain`, browser access into `platform`, so a redesign can replace presentation without touching data, copy, or rules.
- Removed the stale release-gate and physical-device protocol documents, the unused device-audit harness, and tests that pattern-matched source text; SSR markup, asset budget, and artifact data tests replace their behavioral parts.
- Moved 141 unreferenced images and two unused JSON files out of the published `docs/` tree; EN and UK artwork records now list the same images, and the artifact verifier enforces it.
- Prerendered HTML is unchanged apart from asset hashes.

## 2026-10-31 — White Cube redesign

- Replaced Carried Ground / Eroded Vault with White Cube, chosen from six explored directions: Inter display type, a sticky glass header with a Menu layer, pill controls, and sentence case in both Soil and Paper.
- One justified Works grid at every width replaced the mobile index and the desktop Stay stream; previews keep their full composition. Home became a wordmark hero with archive facts, selected works deep-linked to Gallery, and studio routes.
- The artwork detail is a split view with carousel, record, Prev/Next, and ←/→ between works; opening a work morphs its image where the browser supports View Transitions and motion is allowed.
- Exhibitions, Practice, Contact, Commission, legal pages, and the 404 share the new language; Contact gained a copy-address action.
- Retired the Stay reveal engine, the material-stage imagery and its generator, Cormorant Garamond, and the pre-paint motion class; pre-hydration now only redirects legacy links and arms the stall fallback.
- Measured on a local production build at 390 px with 4× CPU and Fast 3G: Home and Gallery LCP 1.77 s, CLS 0.

## 2026-11-01 — Artwork zoom

- The artwork detail image now zooms to full resolution: double-tap or double-click, pinch, trackpad pinch, a zoom button, or + and −. While zoomed, drag, wheel, or arrow keys pan, and Escape returns to the fitted view before it closes the dialog.
- Zoom stops at the master's own pixels and switches the image to the full master. Eight works whose masters are 360 px wide show no zoom on their main image; higher-resolution originals are the only fix.

## 2026-12-20 — Gallery and contact accessibility

- Gallery filters keep their labels visible on hover and keyboard focus. All three availability counts fit a 320 px screen in English and Ukrainian.
- Home and Gallery previews keep the full artwork in view on hover. Long artwork records scroll from the title, and the Practice portrait follows its responsive proportions.
- The menu fills the screen before JavaScript loads. Contact keeps visible errors and accessibility information in sync when visitors copy a message, edit a field or remove an artwork.

## 2026-12-22 — Whole artworks, lighter details, stable language

- The artwork detail shows the full composition at every screen size. On desktop and landscape phones it had cropped most works. Zoom now holds on 320 px screens, where it used to cancel itself. On iPhone it now shows the master's own detail; Safari used to stretch the fitted picture.
- Detail images over 300 KB load as lighter derivatives in place of masters of up to 2.1 MB: no opening image exceeds 638 KB on a phone or a 1440 px Retina screen. Zoom still switches to the full master, and a slow or failed master is reported while the lighter image stays in view. Previews and derivatives keep the master's colour profile, so Display P3 works no longer look dull in the grid.
- Only a visitor's own choice is stored as the language preference. Opening a shared link no longer changes it, the language link in the artwork detail holds, and Ukrainian as a spare browser language no longer overrides English.
- Corrected spelling, agreement, and mistranslated materials in the Ukrainian records and interface, and unified English spelling.
