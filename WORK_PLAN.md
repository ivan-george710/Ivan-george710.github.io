# Implementation plan

1. Inspect brief, resume, photographs, UI references, repository and animation sources. Complete: the workspace was empty with no Git history. Both references and supplied photographs inspected; resume rendered and read.
2. Centralize attributed content and preserve original assets. Extract the authentic portrait embedded in the resume. Keep uncertain project details out of public claims.
3. Build a Next.js App Router portfolio: oversized editorial hero, founder narrative, current ARC venture, CarbonCTRL, engineering index, leadership photography, timeline, academic scoreboard, capability landscape, personal section and contact.
4. Add dedicated about, ventures, projects, project detail, leadership and contact routes, metadata and error states.
5. Add one coordinated GSAP/Lenis motion system with reduced-motion and mobile adaptations; preserve accessible native controls.
6. Validate desktop/mobile in a browser, routes, keyboard behavior, lint, TypeScript and production build. Refine observed defects.
7. Document design, provenance, animation licenses, deployment and outstanding verification. Keep local: do not push or deploy.

## Completion record

Implementation, asset optimization, content provenance, documentation, lint, strict type checks, production compilation/static generation and production HTTP smoke checks completed. Final accessibility source review corrected the capability tab/panel references and labeled conceptual visuals as images. Desktop hero spacing was tightened during source review to keep the introduction/actions closer to the first viewport.

Browser QA was attempted through the supported Windows Computer Use tool, which stopped because it could not determine Chrome's current URL with sufficient confidence for policy enforcement. Browser screenshot/interactive/console/Lighthouse review remains unavailable and is explicitly documented in `QA_REPORT.md`; no visual verification is claimed. No push or deployment performed.

## V2 overhaul

The later V2 request extends the same site. Completed: saturated crimson visual chapters; natural-color photos; reusable measured-height GSAP accordions; animated native menu; card lights and depth; expressive CTA fills; project transition covers; score masks; progression and case-study line animation; responsive/reduced-motion lifecycle updates.

Browser QA now succeeded in a separate Chrome guest window. Desktop and 400px mobile layouts, menu, timeline opening/closing, academic scoreboard, engineering index, ARC, CarbonCTRL, leadership image and contact were inspected. Observed icon/reveal issues were corrected. Current scope and limitations are recorded in `V2_VISUAL_REVIEW.md`; the earlier V1 browser limitation above is historical. All 15 protected content/route/SEO/public asset files remain byte-identical. No dependencies, publication or Git push added.
