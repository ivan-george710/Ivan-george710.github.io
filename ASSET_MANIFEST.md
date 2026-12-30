# Asset manifest

## Current ARC application · 30 December 2026

The active Flutter checkout is Arc on main at `3489abfc0aff6f8240cada755dddbdfdc5fd43bd`, with local modifications including training and authentication work. The screens were captured directly in the existing Flutter widget tests using mocked services and demonstration data. The 390 × 844 layouts were rendered at 2× and converted to 780 × 1688 WebP at quality 91 with Sharp, without cropping or color changes.

- Home and training use `01-home.png` and `02-train.png` from `train_redesign_test.dart`.
- Nutrition uses `02-populated-day.png` from `eat_diary_test.dart`.
- The recovery capture had incomplete typography. The legacy recovery asset was removed.

The campaign remains the square December 12 logo reveal. The media file matches the deployed copy byte for byte. MedRAG uses the existing screenshots from the current repository at `a28286b8520f02420949108574f2af64272f2d92`.

## ARC logo reveal

The [December 12, 2026 reel](https://www.instagram.com/arc.life.india/reel/Dg28yXFNE3J/) is the earliest video visible on the official account. The other visible post is the [December 25 incubation announcement](https://www.instagram.com/arc.life.india/p/DhX4bdORVBL/). The local source `ARC_Intro_Final_2.mp4` matched the published 720 × 720 frame, 10.267-second duration, logo assembly and black-to-white transition. The portrait renders in ARC-SOCIAL use different edits.

The owner authorized portfolio use of the original campaign media. `public/images/work/arc-reveal.mp4` contains the original H.264 and AAC streams with the MP4 index moved to the front for streaming. The file is 1,537,269 bytes. The poster `arc-film.webp` uses the 3.98-second frame. The accompanying VTT describes the animation. Playback is user-initiated and pauses offscreen.

## Midnight silk edition

The abstract satin texture was generated from the supplied art direction. Local WebP variants in `public/images/` are `silk-1920.webp` (1902 × 827, 168,116 bytes) and `silk-960.webp` (960 × 417, 45,150 bytes). The CSS switches at 700 px. Original personal photography and product images retain their source colors. The podium photograph is a leadership preview. All fictional privacy examples are rendered as text. The portrait remains capped at 365 CSS pixels on desktop.

## December 2026 assets

The MedRAG assistant, architecture and evaluation images come from the [project screenshot directory](https://github.com/Ivan-george710/MedRAG/tree/HEAD/docs/screenshots/after). The original ARC website captures were superseded by the Flutter captures described below. The portfolio serves local WebP exports. Faces in the personal photographs retain their original colors. Font delivery uses local WOFF2 copies of the existing licensed typefaces.

**Assets still needed:** authenticated ARC founder or V-Nest incubation photographs, CarbonCTRL hardware or dashboard photographs, and a public PromptShield capture approved for publication. The existing podium and HackClub event photographs are used in their documented context.

## Reimagined portfolio assets — 13 November 2026

All five existing WebP photographs, the original photographic sources were preserved in the archive. The portrait is shown in a modest upright frame within its source dimensions. Responsive WebP copies under `public/images/responsive/` use deterministic resizing with Sharp at quality 88, without enlargement, retouching or color changes. These range from 256 to 960 px wide. `components/portfolio-photo.tsx` selects these through native picture/source elements and keeps the original as fallback. No synthetic photographs, stock substitutes or generated product screenshots were added. Instrument Serif regular/italic and DM Sans regular/medium are self-hosted in `public/fonts/` with their SIL Open Font License notices. Fonts were retrieved from Google Fonts, with license texts from the Google Fonts source repository through its CDN mirror. The original CSS/SVG product mockups have been removed from the active design in favor of factual text and conceptual system flows.

## Original asset record

All supplied visual inputs were inspected. No synthetic personal photographs or substitute identities are used.

| Source | Intended use | Output | Processing |
|---|---|---|---|
| `Ivan_George_Resume_Updated (1) (2).pdf` | Downloadable original resume | `Historical source only` | Superseded by the two current PDFs |
| Portrait embedded in the same PDF, image xref 41, 435 × 580 | Hero | `public/images/portrait.webp` | Extracted with PyMuPDF; WebP quality 90. V2: full natural color; small lower-edge caption gradient only; face unchanged |
| `WhatsApp Image 2026-10-02 at 4.44.40 PM.jpeg` | HackClub leadership section | `public/images/hackclub.webp` | 1280 × 960, WebP quality 87; responsive CSS crop; original photo preserved outside repository |
| `WhatsApp Image 2026-10-29 at 8.06.23 PM.jpeg` | Beyond the build / About | `public/images/candid.webp` | 1280 × 853, WebP quality 87; editorial crop, face unchanged |
| `WhatsApp Image 2026-10-31 at 4.37.31 PM.jpeg` | Leadership / HackClub editorial podium photograph (Home and Leadership) | `public/images/ivan-vit-chennai-podium.webp` | 1126 ? 1280, WebP quality 90, original colors and full composition preserved; JPEG source retained in Git history |
| `WhatsApp Image 2026-10-31 at 4.37.26 PM.jpeg` | Personal storytelling inset (Home and About) | `public/images/ivan-speaking-microphone.webp` | 464 ? 464, WebP quality 90, no upscale or color treatment; JPEG source retained in Git history; no specific event attribution |
| ZIP: `WhatsApp Unknown 2026-10-29 at 8.23.48 PM.zip`, image ending `8.23.32 PM.jpeg` | Scoreboard, color, outline and radius reference | `reference/WhatsApp Image 2026-10-29 at 8.23.32 PM.jpeg` | Guidance only, never rendered on the site |
| Same ZIP, image ending `8.23.33 PM.jpeg` | Frosted surface, crimson forms and light reference | `reference/WhatsApp Image 2026-10-29 at 8.23.33 PM.jpeg` | Guidance only, never rendered on the site |

Product interfaces are original CSS/SVG conceptual studies, explicitly labeled. They are not authentic application screenshots or claims of implemented screen designs. Architecture diagrams likewise describe the supplied project direction. No third-party template or reference-image pixels were incorporated.

Geist is served locally through the `geist` package and Next.js font integration. Lucide supplies interface icons. Images are optimized to WebP at source; static-export Next Image supplies sizing hints and lazy loading without a runtime optimizer; only the hero portrait is priority loaded.

Missing assets: authentic project screenshots, product logos/brand kits, verified project demonstration videos. None have been substituted with misleading assets. The extracted portrait is limited to the resolution embedded in the resume; a higher-resolution original would improve very large displays.
