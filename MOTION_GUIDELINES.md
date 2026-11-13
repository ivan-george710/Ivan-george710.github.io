# Motion guidelines

## Intent

The page is readable before JavaScript. The initial entrance establishes hierarchy across the statement, introduction, actions and portrait. The leadership photograph receives one crop reveal when it comes into view. Pointer feedback communicates interactivity. Native scrolling and native disclosure elements retain browser behavior.

| Interaction | Duration | Easing | Behavior |
| --- | --- | --- | --- |
| Hero entrance | 750 ms, 75 ms stagger | GSAP power3.out | 22 px translation and opacity, once per home route entry |
| Leadership photograph | 1,050 ms | GSAP power3.out | One crop reveal, triggered at 85% viewport height |
| Button feedback | 160 ms | cubic-bezier(.23, 1, .32, 1) | 2 px hover lift and small press response |
| Arrow feedback | 200 ms | Same ease-out curve | Small directional translation |
| Portrait hover | 600 ms | Same ease-out curve | 1.025 scale within the frame |
| Contact card | 260 ms shell, 220 ms child reveals | GSAP expo.out / power3.out | Centered card, short coordinated entrance |
| Contact exit | 180 ms shell | GSAP power3.inOut | Short exit, then native dialog close and focus restoration |
| Menu and experience disclosures | Immediate | Native | Keyboard and frequent actions respond immediately |

## Accessibility and lifecycle

GSAP matchMedia disables movement under prefers-reduced-motion and reverts active route effects on preference changes or unmount. Hover movement is limited to fine pointers that support hover. CSS reduced-motion rules retain color feedback. No content depends on an entrance completing, and there is no splash screen.

ContactCardProvider retains dialog semantics, Escape handling, a focus trap, focus restoration and scroll-position recovery. Opening and closing kill the preceding timeline. Changing reduced motion during an active contact animation settles the card. Download and copy feedback are announced in the live status region.

## Review under Emil's animation standards

| Before | After | Why |
| --- | --- | --- |
| Pointer-driven contact-card tilt | Flat paper card | Removes decorative movement during a contact task |
| 720 ms shell entrance with long reflection sweep | 260 ms shell entrance, no visible sweep | Matches an occasional UI action to its timing budget |
| Global cursor, page wipe, long-running smooth-scroll tick | Native scrolling with route-scoped GSAP effects | Preserves anchors and reduces continuous work |
| Repeated scroll reveals | One leadership photo reveal | Makes motion specific to the photographic story |

Review decision — Approve for the mounted redesign motion. Route effects clean up through GSAP matchMedia, pointer transitions are gated, UI timing stays within its component budget, and reduced-motion preferences preserve readable content. Historical entrance and crimson-thread modules remain recoverable in source. Browser evidence and review limitations are recorded in `QA_REPORT.md`.
