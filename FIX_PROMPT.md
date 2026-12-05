# Portfolio Repair Prompt — Kamran5H/Portfolio

Paste everything below the line into your coding agent (Claude Code, Cursor, Codex, etc.) with the `Kamran5H/Portfolio` repository open.

---

You are a senior front-end engineer. Repair the Next.js static-export portfolio in this repository (`Kamran5H/Portfolio`, deployed to Azure Static Web Apps at https://kamranashraf.is-a.dev). It belongs to Muhammad Kamran Ashraf, an MPhil Chemistry researcher at Quaid-i-Azam University who also builds software. The site's audience is supervisors, admissions committees, research groups and employers. It must read as a credible, fast, honest personal website first. Being a showcase comes second.

A recent "major update" commit (`222fc8c` and the 3 fix-up commits after it) broke several things and added inaccurate content. Fix every issue listed below. Do not add new features beyond what is listed. Do not invent facts, publications, metrics, quotes, poetry or personal experiences. Where a fact is uncertain, remove it or mark it as `TODO(owner)` in a list for me. Never fill the gap with a guess.

## Ground rules

1. Read `AGENTS.md`. This Next.js version is newer than your training data, so read the relevant guide in `node_modules/next/dist/docs/` before changing Next APIs.
2. Keep `output: "export"`. No server runtime. Keep Azure SWA deploy working (`staticwebapp.config.json`, both workflows).
3. Work on a new branch `fix/portfolio-repair`. Commit in small logical commits. Do not force-push `main` and do not rewrite history.
4. After every phase, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. All must pass with zero warnings you introduced.
5. Verify in a real browser (Playwright) at 360×740, 390×844 (iPhone 13), 768×1024 and 1440×900, in both light and dark themes. Check for no horizontal overflow (`scrollWidth === clientWidth`) and no console errors except blocked analytics. Take screenshots and look at them.

## Phase 1 — Critical breakages

### 1.1 The blog is completely broken
- `components/Blog.tsx` is a `"use client"` component whose `posts` state is hard-coded to `[]`. The home page and `/blog` therefore always show "No posts yet", even though two posts exist in `content/blog/`.
  - Fix: make the listing a **server component** that calls `getBlogPosts()` at build time. If you want category filtering, pass the posts as props to a small client component. Otherwise use plain links. Do not use `role="tab"` without matching `role="tabpanel"`; use toggle buttons with `aria-pressed`, or links.
- None of the CSS classes the blog uses exist in `app/globals.css`: `section`, `container`, `section-header`, `section-title`, `blog-*`, `category-btn`, `read-more`, `back-to-blog`. `/blog` and every post therefore render as unstyled raw text. Restyle the blog with the site's existing design system and tokens (`section-shell`, `section-space`, `section-heading`, `eyebrow`, `display`, `tag-list`, `btn`, theme variables) so it matches the rest of the site in both themes.
- Blog pages have no site header, navigation, theme toggle or footer. Add a shared layout for `/blog` and `/blog/[slug]`: the site header with links back to the home sections, a theme toggle and a compact footer. In-page nav links on blog pages must point to `/#research` and similar, not `#research`.
- Markdown tables render as literal `| a | b |` text because `remark-html` has no GFM. Add `remark-gfm`, and render through `remark-rehype` + `rehype-stringify`, or keep remark-html with GFM support. Style tables, code blocks, blockquotes, headings and lists in an `.prose`-style article class.
- Code blocks overflow horizontally on mobile: the post page renders 864 px wide on a 390 px phone. Give `pre` `overflow-x: auto` and `max-width: 100%`, and make the article column responsive.
- Add per-post metadata: canonical URL, Open Graph and Twitter tags, `article:published_time` and JSON-LD `BlogPosting`. Add a reading time and a "← All posts" link at the top and bottom of each post.
- Validate blog front-matter in `scripts/check-content.mjs`: title, ISO date, category ∈ {Curricular, Co-curricular}, excerpt and tags array. Fail the build on invalid posts.

### 1.2 Corrupted and fabricated blog content
- `content/blog/2026-12-04-urdu-poetry-reflections.md` contains machine-garbled text. This includes Devanagari `माँ`, Korean `돌`, Vietnamese `vài`, and Latin glued into Urdu (`تیریibtida`). It also states personal events that the owner never supplied, such as "visa rejections". The authorship of the couplets is unknown.
  - Action: **remove this post from publication** (delete it, or move it to an ignored `drafts/` folder). Add a `TODO(owner)` asking Kamran to supply the exact verses, their poets (or confirm they are his own), and the reflection text in his own words. Do not rewrite the poetry yourself.
- `content/blog/2026-12-04-quantum-espresso-dft-workflow.md` presents a generic workflow as the owner's personal practice. It contains invented specifics: a fake `git_commit "a1b2c3d"`, a fake `total_energy`, "My `scripts/convergence_test.py`", and a promised "Next post" that does not exist. "Open an issue on GitHub" has no link.
  - Action: keep it only as a clearly framed **template/guide**. Remove the fake values (use obvious placeholders such as `<commit>`), remove the "Next post" promise, link GitHub/email properly, and fix the table. Add `TODO(owner)` to confirm the parameter values (ecutwfc 60, ecutrho 240, SG15 ONCV, QE 7.2, DFT-D3) match his real setup. If unsure, add a one-line note saying "values are illustrative".

### 1.3 The home page hides the real portfolio behind a 3D scene
- `components/PortfolioExperience.tsx` makes a full-screen Three.js "studio" the default view for every visitor. The actual content (hero, research, software, background, contact) sits inside `<div class="reading-portfolio" hidden>`. Body scroll is locked, three.js loads on first paint, and on phones the copy card covers the scene while the room nav overlaps the card. The page also exposes two level-1 headings and two `main` landmarks (`role="main"` on the studio div plus `<main>`).
  - Fix: make the **reading view the default and only route content**. All content must be visible, crawlable and scrollable on first load, with no JS required. Keep the 3D studio as an **opt-in** experience behind one clear "Explore the 3D studio" button, lazy-loaded only on click, never on mobile by default. Alternatively remove it entirely if it can't meet these rules. Respect `prefers-reduced-motion`.
  - Exactly one `<h1>` and one `<main>` per page.
  - Remove the floating "Enter 3D studio" pill (`.return-to-studio`). It overlaps the hero "Selected software" link on desktop and the hero links on mobile. If the studio stays, place the entry point inline in the hero or nav.
  - Update `lib/portfolio-view.mjs` and `tests/portfolio-view.test.mjs` to the new default. Keep old `#studio-*` hashes from breaking: they should open the studio or fall back gracefully.
- The decorative hex/molecule from `HeroBackground` sits on top of the intro paragraph on mobile and reduces readability. Keep it behind and away from text, or hide it under 760 px.

### 1.4 Security / build
- `npm run build` aborts on the first run with a Next.js security notice. `npm audit --omit=dev` reports 7 moderate advisories on `next@16.4.2`. Upgrade `next` and `eslint-config-next` to the latest patched 16.x (≥16.5.0), update the lockfile, and re-run all checks. Also run `npm audit` and report what remains in dev tooling.

## Phase 2 — Accuracy and privacy (content files)

Every claim must match the linked repository README or be removed.

- `content/projects.json` → **AI-Coding**: the hook, problem and highlights claim "no cloud dependency", "No external API keys required" and "works with local LLMs via Ollama". The repo README says it drives the official Claude Code, Codex and Gemini CLIs (signed in with the user's own plans) plus OpenRouter via `OPENROUTER_API_KEY`. Ollama is not mentioned anywhere. Rewrite from the README: a local browser UI that runs vendor CLIs and OpenRouter models, with human approval before shell commands. Fix the stack list (remove Playwright unless the repo uses it).
- `content/projects.json` → **Facebook Cleaner**: the card claims it "Respects Facebook's rate limits and ToS boundaries", offers filters for "inactivity, mutual friends" and has "confirmation prompts". It also claims it lets people "clean up years of social clutter in minutes". The README explicitly warns that automation **may break Facebook's Terms of Service**. The real architecture is a FastAPI local backend + browser extension/in-tab collector + Playwright scanner, with keep/remove choices and CSV/Markdown export. Rewrite accurately, or (recommended) **demote it from the 5 featured projects into `lab.json`**. A social-media cleanup bot is not a flagship for a chemistry-research portfolio. Keep the featured set research-relevant: Articles Downloader, QAU Kalam, Subah TaskBook, plus at most one more that the owner confirms.
- Re-verify every other featured and lab description against its README (`gh repo view Kamran5H/<repo>` or clone). Remove anything you can't verify.
- `content/research.json`:
  - Remove the `"manuscript": "Cerium Perspective Partial Recovery / Final manuscript.pdf"` field. It is a private local file path and **is currently shipped in the public JS bundle** (`out/_next/static/chunks/app/page-*.js`). Add a content-check rule that rejects any field value containing `.pdf`, `.docx`, a backslash, or a drive path in research/projects JSON.
  - Both MPhil cards say "Manuscript in preparation". Mark this `TODO(owner)` to confirm. If unconfirmed, use "Ongoing". The DFT card and the MPhil card largely repeat each other: merge them into one MPhil card with an experimental + computational split.
- `content/site.json`: the Google Scholar link is a placeholder (`citations?user=YOUR_ID`). It appears in the footer and in the JSON-LD `sameAs`. Remove it until a real ID exists, and add a content-check rule rejecting `YOUR_ID`, `example.com`, `XXXX` and similar placeholders.
- Privacy decision (`TODO(owner)`): a personal WhatsApp number and WeChat ID are published in three places (studio room 04, contact footer, docs). Keep them in **one** place only (the contact section), or remove them if the owner prefers email-only. Do not repeat them in docs or README.
- `app/layout.tsx` metadata contradicts the content. It says "MPhil Physical Chemistry scholar", "DFT simulations", "energy storage materials", "Software Builder", and there are three different titles. Write one consistent title/description pair from `site.json` and generate the metadata from it. Remove the dead noscript CSS for `.reveal,.card-3d-flip`.

## Phase 3 — Performance and SEO

- Hero portrait `public/images/kamran-portrait-4k.png` is a 3 MB, 2000×1908 PNG served unoptimized (`images.unoptimized: true`) and declared as 1024×1024 (wrong aspect ratio). Generate AVIF/WebP derivatives (e.g. 480, 800, 1200 wide, under ~150 KB for the largest) with correct intrinsic dimensions, and serve them through `<picture>`/`srcset`. Keep the original only if it's linked for download. Update `scripts/check-export.mjs` and its test fixture.
- `certificate-presentation.jpg` (608 KB, 2560×2197) is used as the OG/Twitter image. It has the wrong aspect for `summary_large_image`, and the existing 1200×630 `public/og-image.png` goes unused. Use a proper 1200×630 OG image (verify that `og-image.png` shows the right person/name, or regenerate it). Also produce a compressed ~1600 px web version of the certificate photo for on-page use.
- The certificate photo appears 4 times (studio frame, hero link, milestone figure, OG). Show it once, as the milestone figure.
- `public/sitemap.xml` and `public/robots.txt` are hand-written; the commit deleted `app/sitemap.ts` and `app/robots.ts`. Restore generated `app/sitemap.ts` / `app/robots.ts` (compatible with static export) so posts are added automatically. Delete the static copies.
- Delete orphan public assets that no content references: `public/artifacts/aura.svg`, `brand-scrapers.svg`, `tiktok-hunter.svg`, `source-genius-ext.svg`. Make `scripts/generate-artifacts.mjs` remove stale SVGs, and make the export check fail on unreferenced artifact files.
- Google Analytics loads on every visit without notice. At minimum, mention analytics in a one-line privacy note in the footer. Don't add a cookie banner unless asked.

## Phase 4 — Repetition, structure and polish

- Remove repetition. "Supervised by Prof. Dr. Safeer Ahmed" appears 4+ times, CV buttons about 6 times, the focus list duplicates the stack section, and the studio rooms re-state the hero, research and contact copy. Each fact should appear once, in its natural section. Keep CV in: nav, hero, contact.
- Section numbering is inconsistent: Research 01, Software 02, Methods 03, Collection 04, Blog unnumbered, Contact 05. The nav links to "Background", which is nested inside Research. Make the nav order equal the page order, number every section consistently or drop the numbers, and make "Background" a real section.
- On the home page, show the 3 latest posts as styled cards linking to `/blog`, with no category tabs there.
- Check focus visibility, colour contrast (WCAG AA) in both themes, and tap-target sizes ≥ 44 px on mobile.

## Phase 5 — Repository hygiene

- Delete `claude_code_portfolio_overhaul_prompt.md` from the repo root. It is an AI prompt and does not belong in the public repository. Do not merge `FIX_PROMPT.md` into `main`; it lives only on the `claude/repair-prompt` branch.
- Update `docs/portfolio-review.md` and `README.md` so they describe the site as it actually is now. Remove statements that are no longer true, and remove the phone/WeChat values from docs. Align the Node version (`engines` says ≥22, README says 24): pick 24 in both.
- Add regression tests:
  - Blog: the exported `/blog/index.html` lists every post in `content/blog`, each post page exists, contains the site header, and has no literal `|---|` table text.
  - The home page exported HTML contains the hero `<h1>`, `#research`, `#work` and `#contact` content **not** inside a `hidden` element. It has exactly one `<h1>` and one `<main>`.
  - Content check rejects placeholders and private file paths.
  - No file in `public/artifacts` is unreferenced.

## Deliverables

1. A pull request from `fix/portfolio-repair` into `main`, with a description listing each issue above and how it was fixed.
2. Before/after screenshots at 390 px and 1440 px for: home (top), research, software, contact, `/blog` and one post, in light and dark themes.
3. The output of `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and `npm audit --omit=dev`.
4. A final `TODO(owner)` list of every fact you could not verify and need Kamran to confirm.
