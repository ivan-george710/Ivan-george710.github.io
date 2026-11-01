# GitHub Pages deployment

Repository: https://github.com/ivan-george710/Ivan-george710.github.io

Public origin: https://ivan-george710.github.io

The authenticated account was verified as `ivan-george710`, GitHub user ID `169280551`, using both the connector and GitHub CLI. Only the dedicated portfolio repository is in scope.

## Build and hosting

`next.config.ts` uses `output: 'export'`, `trailingSlash: true`, and `images.unoptimized: true`. Optimized WebP source assets remain unchanged. No base path, asset prefix, Node application server, API keys, or external contact service is needed on Pages. Dynamic case studies use `generateStaticParams()` and `dynamicParams = false`.

Directory indexes support direct nested visits and refreshes. `.nojekyll` preserves underscored Next assets. The existing social-preview artwork renders at build time to `/opengraph-image.png`, giving static hosts an explicit PNG extension. Robots, sitemap, and vCard handlers are also forced static.

The workflow sets `NEXT_PUBLIC_SITE_URL=https://ivan-george710.github.io`, producing indexable pages, route-specific canonical/Open Graph URLs, and an 11-page sitemap. The archived structural monitoring URL still loads, but remains outside the selected-work index and sitemap. Local builds without that variable remain noindex.

## Automatic deployment

`.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatch. It uses Node.js 22 LTS, `npm ci`, lint, route type generation/typecheck, vCard tests, static build, and export validation. Official `configure-pages`, `upload-pages-artifact`, and `deploy-pages` actions publish `out/` through the `github-pages` environment. Permissions are `contents: read`, `pages: write`, and `id-token: write`; no stored personal access token is required. Concurrent deployments are serialized.

GitHub Settings > Pages must use **GitHub Actions** as its source. Future pushes to `main` automatically redeploy; a failed build does not replace the current site. Revert a source commit on `main` to rebuild a previous version.

### Pages setup failure

If `Configure Pages` reports `Get Pages site failed` / `Not Found`, check repository Settings > Pages > Build and deployment > Source and select **GitHub Actions**. A repository with Pages disabled returns HTTP 404 even when workflow permissions are correct. The workflow validates the build and export before checking hosting configuration.

During the November 1, 2026 repair, runs `41048681993` and `41288677644` failed at this step before `npm ci`; the repository reported `has_pages: false`. Pages was enabled through the repository administrator's API access with `build_type: workflow`. This is a one-time repository setting, separate from the committed workflow. Automatic Pages enablement is deliberately not requested by the workflow: `configure-pages` requires a separate administrator token for that operation; routine deployment uses only `GITHUB_TOKEN`.

## Local reproduction

```powershell
npm.cmd ci
$env:NEXT_PUBLIC_SITE_URL='https://ivan-george710.github.io'
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:contact
npm.cmd run build
node scripts/verify-export.mjs
npm.cmd run start -- --port 3006
```

In another terminal:

```powershell
$env:CONTACT_TEST_BASE='http://127.0.0.1:3006'
$env:CONTACT_STATIC_HOST='1'
npm.cmd run test:contact
npm.cmd run test:smoke -- http://127.0.0.1:3006
```

Replace the preview URL with the public origin to repeat live checks. The preview serves actual files, directory redirects, and a 404 status; it has no SPA fallback or Next.js runtime.

## Downloads and limitations

The resume is served unchanged. `Ivan_George.vcf` contains the same centrally maintained contact data as the card, with vCard 3.0 escaping, folding, and CRLF records. The same-origin anchor's `download` attribute supplies its exact filename. GitHub Pages controls MIME/security/download response headers; Next route headers are not carried into a static export. Static-host contact tests verify the actual vCard body and an appropriate file MIME type.

Contact-app import behavior depends on the visitor's browser and device. No address-book save is claimed. GSAP, Lenis, menu, project transitions, accordions, contact-card effects, and clipboard controls run in the browser. Desktop/mobile emulation supports browser QA but does not establish real-device performance or every contact application's import behavior.

`node_modules`, `.next`, `out`, local environment files, reference materials, temporary files, and QA artifacts are ignored by Git. The workflow uploads only `out/`. Earlier `QA_REPORT.md` and `V2_VISUAL_REVIEW.md` describe historical local design reviews.
