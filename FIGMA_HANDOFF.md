# Figma handoff

## Connection status

Figma was discovered in the available plugin directory. It was uninstalled and unauthenticated during this task. The official plugin installation flow was presented. No callable Figma read/write tools became available during the implementation. No Figma file was created and no Figma URL is claimed.

The documented remote MCP setup was checked against Figma's current instructions. The account authorization step must be completed in the user's Codex/Figma session. Local work continued under the brief's explicit fallback.

## Local editable workspace

The three visual directions live as editable HTML in `.ua/design/concepts.html`. The comparison capture is `.ua/design/concepts-desktop.png`. Final rendered page captures are in `.ua/reimagined-qa/`. These are local design artifacts and are excluded from the exported website.

When Figma tools are connected, the intended workspace title is **IVAN GEORGE — PORTFOLIO REIMAGINED**. The supported live-code capture workflow can import the preview at `http://127.0.0.1:3015/` as editable layers. Local captures are references, with no claim of native Figma components or live synchronization.

## Intended workspace areas

- Creative direction and three design concepts
- Typography and color
- Components
- Homepage
- Venture case studies
- Engineering projects
- Leadership
- About
- Mobile compositions
- Interaction specifications

## Design-to-code map

| Design area | Implementation |
| --- | --- |
| Color, type, spacing and responsive composition | `app/globals.css` |
| Contact-card system | `app/contact-card.css`, `components/contact/` |
| Masthead and full-screen menu | `components/layout/header.tsx` |
| Editorial homepage chapters | `components/sections/` |
| Shared case-study template | `components/work-detail.tsx` |
| Verified project and identity content | `data/portfolio.ts` |
| Entrance and photographic mask motion | `components/animations/motion-system.tsx` |
| Share image | `app/opengraph-image.png/route.tsx` |

Token values and responsive rules are recorded in `DESIGN_SYSTEM.md`. Timing and interaction behavior are recorded in `MOTION_GUIDELINES.md`. Every personal photograph comes from `public/images/`. Authentic product screenshots and venture logos remain unavailable.

Official setup reference is [Figma's Codex MCP guide](https://help.figma.com/hc/en-us/articles/39888629089175-Codex-and-Figma-Set-up-the-MCP-server).
