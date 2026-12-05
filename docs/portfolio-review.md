# Portfolio review

Review date: 18 October 2026. Scope: professional positioning, factual consistency, design, accessibility, performance, static delivery, and deployment.

## Positioning and content

The original page placed five large software showcases before the academic narrative. It contained unsupported claims including a 500-user community, sub-45ms queries, a 30% abandonment improvement, and a 95% PDF retrieval rate. These claims were removed. The new selected work leads with a research tool, then a university platform and an offline planner, with sources and implementation tradeoffs.

The owner confirmed Ce-doped NiCo-MOF electrocatalysis as the current MPhil topic. The research section distinguishes current research, computational work, zinc-air literature interests, and previous undergraduate oxide/sensing projects. No publication or submission status is asserted.

The public CV now covers current research, selected software, teaching, and relevant recognition. It avoids public phone numbers and hostel location. Education entries use completion years from the supplied CV rather than inferring programme durations from overlapping records.

The wider project collection preserves access to the broader work through category filtering, text search, a compact initial view, and an explicit expand control. Personal social channels were removed from the professional footer; GitHub, LinkedIn, and ORCID remain.

## Design and accessibility

The initial redesign retained a navy palette. The owner subsequently requested a calmer, more original colour scheme. The current presentation uses warm ivory, charcoal green, muted teal, and restrained brass, including menus, dialogs, preview artwork, and the optional chemistry schematic. The Urdu signature, clear content hierarchy, and responsive layouts remain.

The page includes a skip link, a single H1, semantic sections, native disclosure elements, labelled inputs, a native modal dialog, focus restoration, Escape dismissal, mobile navigation focus handling, and copy-status announcements. Contact and PDF links work without client JavaScript. Content is visible before hydration; there are no reveal effects that hide it.

## Performance and maintainability

Removed the full-page Three.js stage, fabricated interactive project mockups, unused animation hooks, and React Three Fiber/Drei dependencies. The main page and static components are server-rendered into the export. The only 3D scene is an opt-in experience behind an explicit "Explore the 3D studio" button; the reading view is the default. The studio lazy-loads on click, starts paused, stops when hidden/offscreen, disposes resources, and handles context loss/restoration or unavailable WebGL.

The owner subsequently supplied a certificate-presentation photograph. The website uses the original 619KB JPEG with CSS framing and a subtle brightness adjustment; its file bytes and certificate text are unchanged. The full photograph is linked, and the social-preview metadata references it. An AI enhancement was rejected because it altered certificate lettering. Duplicate favicon routing was fixed.

Next.js and React were upgraded to current verified stable versions (Next.js 16.5.0+). ESLint uses its standalone flat configuration. JSON syntax-only validation was replaced with field, link, ID, resource, and cross-reference checks. Static export validation verifies navigation and local assets.

Blog posts are rendered with remark-gfm for GitHub Flavored Markdown support (tables, code blocks, blockquotes). The blog index and post pages are server-rendered at build time with proper layout, header, theme toggle, and footer. Per-post metadata includes canonical URL, Open Graph, Twitter tags, and JSON-LD BlogPosting.

## Deployment

The Azure workflow now installs, lints, builds, and validates before uploading the exact static output. The hosting configuration is copied into that output. A true 404 response replaces the catch-all home-page rewrite. Deployment remains on the existing domain and Azure app.

## Release validation

Release validation covers production compilation, TypeScript, content validation, and local assets. The regression suite now contains content-contract checks and export-contract checks, including complete hosting configuration, project workflow coverage, and the certificate photo. ESLint and formatting checks cover the maintained sources.

Browser checks covered 320px mobile, 768px tablet, and 1440px desktop layouts; no horizontal overflow was observed. The portrait loaded successfully. Checked document target selection, native modal focus, Escape dismissal and focus restoration, mobile menu scroll locking and background isolation, case-study expansion, software category filtering and empty search results. The optional schematic loaded, animated on request, and removed its canvas on collapse. No browser errors were reported during these checks.

The preview returns HTTP 200 for the home page and public CV, application/pdf for the CV, and HTTP 404 for an unknown path. All public GitHub repositories were found in the owner's public repository inventory. Both the portfolio domain and QAU Kalam responded with HTTP 200 over HTTPS.

## Ongoing maintenance

The follow-up release adds original interactive workflow studies: embedded featured previews and collection previews in accessible dialogs. Each uses project-specific stages and labelled sample content, with no backend or account actions. Public work links to its actual source or live application. Private studies expose conceptual workflows only. Every project also has a downloadable SVG workflow sheet generated from the same content catalog. Build validation requires exactly one artifact per project, validates the stage data, and checks exported sheets.

The header offers warm ivory and charcoal themes and remembers an explicit choice in browser storage. A small head script applies a saved theme before hydration. The charcoal theme uses warm neutral surfaces rather than the original navy. Theme-aware vector illustrations and the scientific viewer retain their contrast. The viewer supports horizontal dragging, keyboard-accessible rotation/reset controls, and opt-in animation. Software-preview illustrations have modest pointer-driven perspective; reduced-motion preferences disable that effect. There are no continuously running project canvases.

The contact area publishes WhatsApp and WeChat through click-to-chat links and selectable, copyable IDs. The website sends no messages. Clipboard failure leaves the exact ID visible for manual copying.

Production dependency audit after the upgrade: zero known vulnerabilities. The full dependency audit still reports advisories in build/lint tooling. These tools are not included in the published static files. Do not claim the entire development dependency tree is vulnerability-free; review upstream fixes before future builds.

The local Windows application-control policy blocks the newly installed native SWC module. Builds use the supported Webpack and WebAssembly fallback; no system protection was changed. CI runs the same Webpack build on Linux.

Research progress, opportunity preferences, and external project availability require periodic owner review. Add DOI or repository links for future public results. Add project measurements only with a recorded method, baseline, and date. The optional schematic remains conceptual and must not be relabelled as a refined structure.

The GitHub profile is outside this repository and still needs the owner to align its current research description with the confirmed MPhil topic. This overhaul did not modify other repositories or send any messages.

The form prepares email and has no backend. Supporting documents stay off the public export. CSP allows inline code for static Next.js hydration; a stricter hash-based policy would require regenerating hashes for every deployment.

## November 2026 refresh

- Every project preview now has its own line drawing (`components/ProjectMotif.tsx`) instead of five shared templates. Drawings use the existing theme tokens and follow the active workflow stage; no continuous animation.
- Featured projects show the problem and highlights beside the preview; the expandable case study keeps implementation and impact.
- The MPhil card spans the full width with a conceptual water-splitting sketch (OER/HER, schematic polarisation curve). It is labelled as conceptual and draws no measured data.
- The certificate-presentation photograph appears as a captioned milestone in the background section.
- Hero caption no longer uses "AI Systems Architect"; the photo link reads "Certificate presentation" rather than "Award".
- The studio's collection link counts projects from content instead of a hard-coded 22.
- `SourceGenius-Extension` returned 404; the card now links to the public `SourceGenius-Share` bundle.
- Validation: lint, TypeScript, 21 tests, production build with content/export checks; 375px mobile shows no horizontal overflow; dark theme and stage controls checked in a browser with no console errors.

## December 2026 repair (fix/portfolio-repair)

- **Blog**: Fixed server-side rendering with `getBlogPosts()` at build time. Added proper layout with site header, theme toggle, footer. Added remark-gfm for GitHub Flavored Markdown. Fixed code block overflow on mobile. Added per-post metadata (canonical, OG, Twitter, JSON-LD BlogPosting). Added reading time and "← All posts" links. Added blog front-matter validation.
- **Content accuracy**: Removed corrupted Urdu poetry post (moved to drafts). Cleaned up Quantum ESPRESSO post — removed fake values, "Next post" promise, fixed table, proper GitHub/email links, added TODO(owner) for parameter verification.
- **Reading view default**: Made reading view the default; 3D studio is now opt-in behind explicit "Explore the 3D studio" button. Removed floating "Enter 3D studio" pill. Hero background hidden under 760px.
- **Security**: Upgraded Next.js and eslint-config-next to 16.5.0. Zero production vulnerabilities.
- **Content fixes**: Rewrote AI-Coding from README (runs vendor CLIs + OpenRouter, not Ollama). Demoted Facebook Cleaner to lab.json with accurate ToS warning. Removed manuscript field from research.json (private path). Merged MPhil cards into one with experimental/computational split. Removed Google Scholar placeholder. Updated metadata from site.json consistently. Removed dead noscript CSS.
- **Performance/SEO**: Restored generated app/sitemap.ts and app/robots.ts. Deleted orphan artifact SVGs. Added privacy note for analytics in footer.
- **Structure**: Fixed section numbering (01 Research, 02 Software, 03 Methods, 04 Background, 05 Collection, 06 Contact). Made Background a real section. Removed duplicate "Supervised by" and CV buttons (kept in nav, hero, contact). Added 3 latest posts to home.
- **Hygiene**: Deleted claude_code_portfolio_overhaul_prompt.md. Updated README.md and docs/portfolio-review.md. Aligned Node version to 24 in engines and README.