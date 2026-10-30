# The Crimson Thread

`components/animations/crimson-thread.tsx` mounts one persistent, decorative Canvas in the shared layout. It uses the existing GSAP ticker; Lenis and the existing animation system are unchanged. There are no new dependencies, server requests, routes, or assets.

The continuous Catmull–Rom spine in `lib/crimson-thread.ts` travels down the document with a returning loop on desktop. A moving light wake has a smooth leading edge and long fading tail. Slow horizontal wandering, changing width, background ruby illumination, and brightness variation add depth without particles or a uniform neon stroke. All colors stay within true red, scarlet, and ruby.

The rendering polish keeps that geometry and motion unchanged. A high-opacity, sharp scarlet core now dominates a narrow, faint red edge stroke. The broad outer stroke and concentrated on-path bloom have been removed. Sparse, very low-opacity ruby illumination is offset into the background, with no additive accumulation. Minimum core widths keep the unblurred line visible on mobile as it narrows.

The sharp rendering was inspected in desktop and 400 × 785 mobile previews for visibility, precise edges, and text clearance. Lint, typecheck, production build, export integrity, and the existing three thread tests passed after the refinement. Placement masks and the motion/navigation lifecycle were compared with the pre-polish source and are unchanged. No push or deployment was performed.

## Placement and preservation

The Canvas sits above the body background and below `#main`. Existing surfaces and foreground content paint above it. Native dialogs remain in the browser’s top layer. The Canvas has no pointer events or accessibility-tree content.

Geometry is cached after route/layout changes. Hero, header, red academic/contact chapters, case-study introductions, footer, and natural photograph frames are excluded. Red-section boundaries have a 72px fade. Cached text-line masks give typography clearance while retaining the negative space between columns. Existing pages, photographs, typography, project descriptions, contact card, and downloads are unchanged.

The same Canvas and clock persist across navigation. New geometry fades in after content settles. Accordion, filter, and capability-tab changes invalidate old masks rather than drawing through moving text. Future special surfaces can opt out using `data-thread-exclude`.

## Rendering cost and lifecycle

Only viewport-adjacent spine samples are drawn. There is no document-height bitmap and no layout scan in the draw loop. Text geometry is measured on debounced layout changes; scrolling repositions the cached masks. A tiny, pre-rendered radial sprite supplies bloom without per-frame blur filters.

Desktop pixel ratio is capped at 1.5. Compact/coarse-pointer mode uses fewer samples, a simpler spine, smaller bloom, pixel ratio 1, and a 30fps cap on this renderer only. GSAP’s global refresh rate remains untouched. The renderer detaches from the ticker while hidden, behind an open dialog, during geometry replacement, or when the viewport is completely covered by excluded sections. Reduced motion hides it entirely. Observers, listeners, queued measurements, and the ticker callback are cleaned up on unmount.

These are rendering budgets, not a claim of a measured FPS on every GPU.

## Checks

```powershell
node --test scripts/crimson-thread.test.mjs
npm.cmd run lint
npm.cmd run typecheck
$env:NEXT_PUBLIC_SITE_URL='https://ivan-george710.github.io'
npm.cmd run build
node scripts/verify-export.mjs
npm.cmd run test:smoke -- http://127.0.0.1:3006
```

The focused tests cover position/tangent continuity at curve seams, bounded geometry on long pages, actual returning loops, continuous wake seams, and changing light at a fixed document position. The static export and existing HTTP/contact checks cover all 12 pages, assets, metadata, and preserved downloads.

Browser review used the local exported site at 1536px desktop width and a 400 × 785 responsive mobile viewport. It covered the unchanged hero, the first dark story section, visibly changing light at a stationary scroll position, scrolling, About navigation, red academic-section exclusion and subsequent re-entry, glass-panel depth, the PII case-study transition and dark body, contact-modal layering, mobile navigation, and reduced motion. The reduced-motion command changed to “Do not emulate” after enabling the override; the thread disappeared, and normal motion was restored afterward. No real-device GPU or universal FPS benchmark is claimed.

On Windows, this Next.js version exports some segmented RSC prefetch files into nested directories while its browser client requests dotted filenames. The existing deployed Linux Pages build returns those dotted files successfully. For local client-navigation QA only, aliases matching the Linux filenames were added to ignored `out/`; application routes, build configuration, hosting workflow, and deployed source were not changed to work around that framework issue. A subsequent Windows build may regenerate the original local filenames.

Lint, typecheck, production export, export-integrity verification, the three thread tests, all five contact tests against the static preview, and the 12-page smoke check passed. The static HTML contains one decorative Canvas. No push or deployment was performed for this feature.

## Technique references

The implementation is original. Techniques considered included [GSAP’s shared ticker](https://gsap.com/docs/v3/GSAP/gsap.ticker/), [Codrops path sampling](https://tympanus.net/codrops/2022/01/19/animate-anything-along-an-svg-path/), [Codrops smooth-scroll path experiments](https://github.com/codrops/OnScrollPathAnimations), [Three.js curve geometry](https://threejs.org/docs/#api/en/extras/curves/CatmullRomCurve3), [React Three Fiber rendering budgets](https://r3f.docs.pmnd.rs/advanced/scaling-performance), and [MDN Canvas optimization](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas). A small Canvas 2D renderer was selected to fit the established stack without adding a WebGL scene or another scroll engine.
