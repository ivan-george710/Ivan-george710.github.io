# Design system

## V2 visual direction (current)

Electric crimson `#F50032`, signature red `#E60026`, vivid scarlet `#FF3048`, cherry `#C90030`, burgundy `#610018`, near black `#090507`, soft white `#FFF6F5`. Red is the atmosphere in the hero, academic chapter, menu, venture studies, case-study title fields, and contact ending. Dark editorial sections provide rhythm between them. The original tokens below describe V1; the V2 token block at the end of `app/globals.css` is authoritative.

All photographs retain natural color. No grayscale, desaturation, luminosity blending or dark event-photo overlay remains. The leadership caption now sits on a separate red field below the full-width photograph. A small lower-edge gradient makes the hero caption legible without covering the face.

Illuminated glass uses translucent cherry/burgundy gradients, high reflective edges, controlled blur and inset highlights. Pointer-following light appears only on fine pointers; all touch content remains directly accessible. White text replaces red-on-red accents inside bright chapters.

The timeline retains native details/summary semantics and adds measured expansion, animated collapse, clip masks, staggered content, plus/minus morph, header sweep, numbered editorial layout and luminous borders. Fullscreen navigation remains a native modal with real links and gains a GSAP red-field reveal plus staggered masked labels. Every motion has a reduced-motion fallback. Existing content and route structure are preserved.

## Direction

An editorial founder’s portfolio: giant typographic identity, documentary photography, patient negative space, selective red-glass surfaces, and strong information hierarchy. The owner’s two references drive the academic panel and translucent venture studies. The rest of the page uses quieter black surfaces so these moments retain emphasis.

## Tokens

| Token | Value | Use |
|---|---|---|
| Background | `#050505` | Canvas |
| Secondary surface | `#0B0507` | Quiet depth |
| Crimson | `#D60025` | Primary actions |
| Deep red | `#700014` | Ambient forms |
| Highlight | `#FF163A` | Fine accents, focus, emphasis |
| White | `#F7F5F5` | Primary content |
| Muted | `#A7A0A2` | Readable supporting copy |

Metadata annotations may be smaller and more muted than body text; critical content is repeated in readable text and not conveyed only through decorative labels.

## Typography and layout

Geist Sans, locally served. Display weights 500–650, tight tracking, fluid sizes. Small uppercase labels establish chapter and role context. Body copy uses relaxed line-height. Layout: maximum 1800px, fluid gutters from 24 to 96px, a distinct narrative per section. No progress bars or skill percentages.

Hero: identity typography overlaps an authentic extracted portrait. Desktop uses asymmetrical spatial layering. Mobile moves the photograph below the name, then follows it with the statement and actions; it does not scale down a desktop canvas.

Work: ARC is first and receives the larger desktop column. Product studies communicate intent without presenting invented screenshots. Engineering uses a filterable editorial index rather than a wall of identical cards. Leadership uses a full-width documentary photograph. Academics uses the reference’s thin dividers, rounded frame, and opposing crimson pools.

## Surfaces

15–30px radii for framed panels; smaller radii for controls. Glass uses translucent red-black gradients, a thin reflective border, an inset highlight, restrained shadow, and backdrop blur. Glass is limited to a few product surfaces, so it does not turn the entire site into an interface dashboard.

## Interaction

Hover accents are supplemental. Every destination is a real link and every action a native control. Project filters use pressed-state buttons. Capability navigation uses ARIA tabs with Up/Down/Home/End controls. Timeline uses native details/summary. Menu uses native modal dialog with browser focus containment, Escape, and focus return. Skip link and explicit focus outlines support keyboard navigation.

Touch uses the same visible project links and generous targets; no hover-only content is necessary to understand a project. Mobile keeps native scrolling. Reduced motion disables entrance, parallax, ambient drift, magnetic and cursor behavior. The base server-rendered content is visible before animation initializes.
