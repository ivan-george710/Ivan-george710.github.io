# Ivan George — personal portfolio

A Next.js App Router portfolio with warm-paper editorial layouts, natural-color photography, dedicated case studies, restrained GSAP motion and an accessible contact card with a downloadable vCard. GitHub Actions builds a static `out/` artifact and publishes main to GitHub Pages. The reimagined design is developed on `portfolio-reimagined`.

Public origin: <https://ivan-george710.github.io>. Repository: <https://github.com/ivan-george710/Ivan-george710.github.io>.

## Requirements and install

Use Node.js 22 LTS or newer compatible LTS and npm. Validated on Node 22.16.0 / npm 11.12.0 on Windows. All exact dependency versions are in `package-lock.json`.

```powershell
cd "C:\Users\ivang\Portfolio Website"
npm.cmd ci
```

On macOS/Linux, use `npm` in place of `npm.cmd`. The `.cmd` form avoids Windows PowerShell script-signing restrictions without changing system policy.

## Local execution

```powershell
npm.cmd run dev
```

Open <http://127.0.0.1:3005>. Photos, icons, fonts, and resume are served locally. “Let’s talk” and “Save my contact” open the paper contact card. Its email link opens the visitor’s email client. The local static redesign preview can also run on port 3015 with `node scripts/serve-static.mjs --port 3015`.

## Checks and production execution

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start
```

In another terminal while the production server is running:

```powershell
npm.cmd run test:smoke -- http://127.0.0.1:3005
```

For a production export, set `$env:NEXT_PUBLIC_SITE_URL='https://ivan-george710.github.io'` before building. `npm run start` serves `out/` with a plain static server; it does not run Next.js. `next typegen` runs before TypeScript so a fresh checkout can be checked before building.

The smoke check validates all 12 pages (including the retained archived case study), selected-work ordering, transitions, internal links/anchors, headings, ARIA references, static scripts/styles/fonts/images, vCard, exact resume download, and 404 behavior. It writes `qa/smoke-results.json` (ignored). `node scripts/verify-export.mjs` also checks production canonicals, Open Graph URLs, indexing rules, sitemap, and export integrity. HTTP checks do not replace browser review.

`npm run build` also runs `scripts/normalize-export.mjs` through npm's postbuild lifecycle. It adds dotted aliases for Windows-exported Next.js segment payloads so client prefetch URLs resolve on a plain static host. Existing payloads are retained and byte-checked. Linux exports whose filenames already match need no aliases.

## Pages

| Route | Content |
|---|---|
| `/` | Complete narrative portfolio |
| `/about` | Personal story, disciplines, experience, academic record, capabilities |
| `/ventures/arc` | Current venture, product direction, architecture, incubation, status |
| `/ventures/carbonctrl` | Problem, idea, build, validation, lessons |
| `/projects` | Filterable engineering index |
| `/projects/pii-privacy-engine` | PII privacy project, described within the supplied and verified scope |
| `/projects/promptshield` | AI security gateway development story |
| `/projects/orvio` | Full-stack event application |
| `/projects/ai-interview-assistant` | Coding practice and model feedback |
| `/projects/structural-health-monitoring` | Archived proposed architecture; retained URL, excluded from selected work |
| `/leadership` | HackClub responsibilities, progression, event photograph |
| `/contact` | Email, GitHub, LinkedIn, resume |

Metadata assets: `/opengraph-image.png`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`. Pages use trailing-slash directory indexes for direct visits and refreshes on GitHub Pages. `/Ivan_George.vcf` is exported at build time. Unknown routes receive a custom 404.

## Editing

- `data/portfolio.ts`: all identity, biography, roles, work, chapters, architecture, skills, and academic content.
- `components/sections/`: composable narrative sections.
- `components/work-detail.tsx`: shared case-study template.
- `DESIGN_DIRECTION.md`, `DESIGN_SYSTEM.md`, `MOTION_GUIDELINES.md`: the current creative and interaction system.
- `FIGMA_HANDOFF.md`: editable local concepts, connection status and design-to-code mapping.
- `components/animations/motion-system.tsx`: animation lifecycle and responsive motion settings.
- `app/globals.css`: tokens, layouts, responsive compositions, keyframes.
- `public/images/`: optimized authentic photographs.
- `public/documents/`: the unchanged resume PDF.
- `reference/`: visual references only, never served as final site assets.

## Validation and limits

V2 extends the existing site with red-dominant hero, academic and contact chapters, full-color photography, illuminated glass, pointer-following card lights, cinematic measured-height accordions, sequential fullscreen navigation and project transitions. No dependencies were added. Browser review now works through an isolated Chrome guest window, including desktop and 400px mobile inspection. See `V2_VISUAL_REVIEW.md` for exact tested scope and remaining limits. Lint, type checks, build, and route/asset smoke checks are recorded there; no Lighthouse score or real-device performance result is claimed. `QA_REPORT.md` preserves the original V1 history.

The resume portrait is only 435 × 580 at source. Product illustrations are conceptual, not screenshots. PII Privacy Engine uses the owner's supplied scope without inventing Optiv implementation or deployment details. Unverified demos/repositories, event milestones, patent claims, funding, and adoption metrics are intentionally omitted. See `CONTENT_VERIFICATION.md`.

## Deployment

Pushes to `main` and manual runs of `.github/workflows/deploy.yml` build and publish the portfolio using official GitHub Pages actions. The workflow supplies the verified origin, enables production indexing, and verifies the export before upload. See `DEPLOYMENT.md`. Local builds without an origin retain noindex rules and an empty sitemap.

Further documentation: `DESIGN_SYSTEM.md`, `ASSET_MANIFEST.md`, `ANIMATION_ARCHITECTURE.md`, `CONTENT_VERIFICATION.md`, `DEPLOYMENT.md`, `QA_REPORT.md`.

The contact-card implementation, generated vCard, and focused validation are documented in `CONTACT_CARD.md`. Run `npm.cmd run test:contact` for serializer checks; set `CONTACT_TEST_BASE` to the running site origin to also verify download headers and bytes.
