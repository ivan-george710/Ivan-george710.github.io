# Portfolio design system

## Typography

Instrument Serif supplies the name masthead, display headings, case-study titles and academic numerals. Its italic is reserved for selected editorial statements. DM Sans supplies body copy, navigation, metadata and controls. Both fonts are self-hosted under `public/fonts/`, with their SIL Open Font License files included.

Body text is 16 px with 1.65 leading. Desktop display sizes range from 60–112 px. Section headings range from 48–76 px. Project titles are 42 px on desktop and 36 px on mobile. Mobile cover titles use 56–60 px. Factual labels use 12–14 px. All core text remains live HTML.

## Color tokens

| Token | Value | Role |
| --- | --- | --- |
| paper | `#f3f0e8` | Primary background |
| surface | `#e9e7dd` | Venture section and supporting surfaces |
| ink | `#252a26` | Text and primary rules |
| muted | `#62675f` | Secondary metadata |
| accent | `#315845` | Links, selected emphasis, focus and contact field |
| line | `#252a2630` | Subtle editorial rules |
| leadership field | `#dfe3d8` | Photography chapter |

Case-study covers use low-chroma subject-related tones. ARC shares the leadership green, CarbonCTRL uses `#e7dfce`, event work uses `#e0e7e8`, interview work uses `#e8e3da`, and security uses the base surface. Photographs retain their original color.

## Layout and spacing

The page uses equal outer gutters with `clamp(24px, 5.55vw, 96px)` and a maximum content width of 1440 px. Sections use content-led height and 80–144 px desktop padding. Mobile sections use 72 px padding. Working gaps use 8, 12, 16, 20, 24, 32, 40, 48 and 64 px values.

The 100 px desktop masthead sits in normal flow. The hero fills the remaining initial viewport where its content fits. On mobile the masthead is 80 px and the portrait/biography form their own compact two-column composition. Following chapters expand with their content.

## Components

- Text navigation and a full-screen native dialog expose all routes. The first keyboard stop is Skip to content.
- Actions are square, restrained and at least 44 px tall. The primary action uses forest green. Underlined text actions are secondary.
- Ventures are open essays with role, dates, product direction and verified evidence.
- Engineering is a title-led index with All work, AI & security and Applications filters. Category counts derive from the data.
- Experience uses native details/summary controls. GNX opens initially to surface professional experience.
- Academic results use tabular structure and clear serif scores.
- Contact is a forest-green closing field with email, phone, social links, resume and vCard. The contact dialog uses a flat paper surface.
- Case studies use topic-colored covers, source-driven chapters, chapter navigation, conceptual system flows and next-work links.
- PortfolioPhoto pairs the original Next Image fallback with responsive picture sources from 256–960 px. The hero loads eagerly with high fetch priority.

## Responsive behavior

At 1050 px, experience and capabilities become single-column layouts. At 700 px, the desktop navigation gives way to the menu control, content splits stack, venture titles scale down, project rows prioritize titles, and the case-study chapter navigation becomes a wrapping list. Architecture flows become vertical. The 320 px width receives explicit overflow verification.

## Motion and browser details

The ease-out token is `cubic-bezier(.23, 1, .32, 1)`. Movement is concentrated in the hero entrance, one leadership crop reveal and pointer feedback. Native scrolling handles all anchors. Selection, scrollbar colors, focus rings, hover and active states use the same palette. Reduced motion preserves content and control state without movement. `MOTION_GUIDELINES.md` records exact timing.

## Source of truth

`app/globals.css` and `app/contact-card.css` implement these tokens. `data/portfolio.ts` owns all structured identity, experience, academic and project records. `CONTENT_VERIFICATION.md` describes the evidence for claims. Historical visual docs describe earlier versions and remain recovery context.
