# Portfolio Repair — Round 2 (Kamran5H/Portfolio)

Round 1 (PR #1, merged into `main`) fixed most issues. Fix the remaining ones below. Work on a new branch `fix/portfolio-repair-2` from the latest `main`, and open a draft PR at the end. Do not invent facts. Do not commit this file.

Read `AGENTS.md` first. After every change, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Verify with Playwright at 390×844 and 1440×900, in light and dark themes. Scroll each section into view before taking screenshots, because images lazy-load.

## 1. "TODO(owner)" text is visible to visitors (critical)
- `content/research.json` sets the MPhil status to ``Ongoing — `TODO(owner)` confirm manuscript status``. This shows on the research badge.
- `content/blog/2026-12-04-quantum-espresso-dft-workflow.md` contains a visible note with `` `TODO(owner)` ``.
- Fix: set the status to `Ongoing`. Change the blog note to: "Parameter values are illustrative; adapt them to your own system." Keep the owner TODOs **only** in the PR description and `docs/portfolio-review.md`, never in `content/`.
- Add a check in `scripts/check-content.mjs` and a test: the build fails if `TODO`, `FIXME`, `YOUR_ID`, `XXXX` or `lorem` appear in `content/**` or anywhere in the `out/**/*.html` text.

## 2. Unstyled "Explore the 3D studio ↗" button below the footer
- `components/PortfolioExperience.tsx` renders `<button className="enter-studio-btn">` after the reading content. `.enter-studio-btn` has no visual styles, so a bare button appears at the bottom-left under the footer. It also duplicates the hero's "Explore the 3D studio" button.
- Fix: delete that bottom button. Keep only the hero entry point. Remove the now-unused `.return-to-studio` CSS rules (including in the `@media print` and mobile blocks), but keep the print rules that matter for `.studio-portfolio` and `.reading-portfolio`.

## 3. Real content is still `hidden` in the static HTML
- `out/index.html` still wraps everything in `<div class="reading-portfolio" hidden="">`. That div only becomes visible after JavaScript runs. Without JS (crawlers, slow phones) the page shows nothing, and only a `<noscript>` hack un-hides it.
- Fix: render the reading content visible by default on the server (no `hidden` attribute in the export). Only hide it on the client when the visitor has explicitly entered the studio. Make sure the server snapshot of `useSyncExternalStore` returns `"reading"`, not `"studio"`.
- Add an export test: `out/index.html` contains `id="research"`, `id="work"` and `id="contact"` with no ancestor carrying `hidden`.

## 4. Background section layout is broken (desktop)
- In `components/Background.tsx`, the certificate photo sits in the left column with a large empty area to its right. The timeline starts directly under the photo caption with no spacing, at full width.
- Fix: use a two-column layout ≥ 900 px. Left: intro text + milestone photo. Right: the timeline. Stack them on mobile with proper spacing. Check it at 1440 and 390.

## 5. Research grid has an empty slot
- After merging the MPhil cards, `.research-grid` still has 3 columns. The second row holds only 2 cards, leaving an empty third column.
- Fix: make the non-lead cards a 2-column grid on desktop (1 column on mobile).

## 6. Images still unoptimized
- `public/images/kamran-portrait-4k.png` is still 3.0 MB (2000×1908). `Hero.tsx` declares it as 1024×1024 (wrong aspect ratio), with `images.unoptimized: true`.
- Fix: add a build-time script (e.g. `sharp` as a dev dependency) that writes `kamran-portrait-{480,800,1200}.avif/.webp`, plus a compressed ~1600 px `certificate-presentation.webp`. Use them through `<picture>` with correct width/height (2000×1908 ratio). Keep the hero image under ~200 KB at 1200 px. Update `scripts/check-export.mjs` and `tests/export-validation.test.mjs`.

## 7. Blog SEO gaps
- `/blog` has **no `<h1>`**: `BlogList.tsx` uses `<h2>`. Render an `<h1>` on `/blog`, while the home-page "latest posts" keeps its `<h2>`.
- `/blog` is missing from `app/sitemap.ts`. Add it.
- Blog post pages have no `og:image`/`twitter:image`. Use `/og-image.png` as the default.
- `app/robots.ts` disallows `/cv/`. Remove that rule so the public CV can be found. Keep `/artifacts/` disallowed if you like.

## 8. Regression tests (round 1 added none; still 21 tests)
Add tests to `tests/export-validation.test.mjs` (or new files) that run against `out/`:
- `/blog/index.html` links to every `.md` post in `content/blog` (top level only, excluding `drafts/`), and each post page exists, has one `<h1>`, the site header, and no literal `|---|` text.
- The home page has exactly one `<h1>` and one `<main>`.
- No placeholder or TODO text in the exported HTML (see item 1).
- Every file in `public/artifacts` is referenced by `content/artifacts.json`.

## 9. Repository hygiene
- `content/blog/drafts/2026-12-04-urdu-poetry-reflections.md` still contains the garbled text (Devanagari, Korean and Vietnamese characters). It sits in a public repo. Move it out of the repository (add `content/blog/drafts/` to `.gitignore` and `git rm --cached` it), or replace its body with a placeholder until the owner supplies the verses.
- Delete the stray `tsconfig.tsbuildinfo` if it is tracked. `*.tsbuildinfo` is already ignored.

## Owner decisions (list in the PR, do not change the site)
- Keep the WhatsApp number and WeChat ID public in the contact section? They are currently shown.
- Confirm the MPhil manuscript status.
- Confirm the DFT parameter values in the blog post.
- Supply the Google Scholar ID if one exists.
- Supply the Urdu verses + poets for the reflections post.

## Deliverables
A draft PR with: a summary per item, screenshots (390 + 1440, light + dark) of the hero, research, background, `/blog` and a post, and the output of lint, typecheck, test, build and `npm audit --omit=dev`.
