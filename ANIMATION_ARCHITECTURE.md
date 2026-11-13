# Animation architecture

The reimagined design uses the route-scoped GSAP system documented in `MOTION_GUIDELINES.md`. The V1/V2 sections below describe historical implementations retained for recovery. EntranceExperience, CrimsonThread, Lenis and CinematicAccordion are unmounted in the current layout.

## V2 additions (current)

No new dependencies or animation engines. Existing GSAP/ScrollTrigger and Lenis remain the system. The V1 notes below are retained as implementation history where not superseded here.

- `CinematicAccordion` progressively enhances native details/summary. An interruptible tween runs between the panel's current pixel height and the measured inner-content height. Only after completion is inline height removed for natural responsive sizing. A ResizeObserver retargets active expansions when content changes. Closing retains the open element until its exit finishes; content becomes inert immediately, with focus returned to the summary if needed. Plus/minus, traveling header light, vertical clip, stagger, background bloom and illuminated edge form one sequence. Reduced motion settles immediately. Tweens, timelines, listener, observer and context are disposed on unmount.
- The menu owns its own scoped GSAP timeline: expanding crimson field, sequential masked text, smaller metadata and arrow reveal. Exit reverses the editorial movement and fades the modal before native close. Escape goes through the same close path. Navigation proceeds after the close sequence, using the existing exact destinations. Reduced-motion reopening explicitly resets any styles left by an earlier animated visit.
- `MotionSystem` delegates pointer lights on cards/academic rows, keeping one pointer listener. CSS variables position radial light; only the active surface paints it. Magnetic targets are tracked so every active tween is killed during teardown. Hero and menu forms respond subtly to pointer position.
- Explicitly marked project links use a 360ms crimson cover and a 650ms route reveal. Modified-click, new-tab, download and reduced-motion behavior retain normal links. A bounded recovery timer clears the decorative cover if navigation stalls; route change cancels the timer. No router rewrite or additional transition library.
- Hero: cinematic character reveal, portrait clip reveal, slowly moving saturated crimson forms. Academics: masked score entrances preserve the exact displayed values; no fake counting or business metrics. Progression: scroll-drawn red line and staggered stages. Case studies: scroll-drawn chapter rules, depth and brighter conceptual studies.
- MatchMedia now also responds to viewport/pointer changes so resizing into mobile destroys desktop Lenis and switches to gentler parallax. Reduced-motion changes revert the scene, settle active disclosures/menu transitions and remove the page cover.

Research revisited: [GSAP context](https://gsap.com/docs/v3/GSAP/gsap.context()/), [Lenis](https://github.com/darkroomengineering/lenis), [Motion exit patterns](https://motion.dev/docs/react-animate-presence), [Codrops](https://tympanus.net/codrops/), [React Bits](https://www.reactbits.dev), [Aceternity](https://ui.aceternity.com/components). Techniques were implemented in the existing architecture; no third-party demo component was copied. Existing license notes below still apply.

## Implemented system

One owner component: `components/animations/motion-system.tsx`. GSAP and ScrollTrigger handle entrances and scroll-linked transforms. Lenis handles desktop wheel smoothing on fine pointers at >=900px. Lenis is driven by the GSAP ticker, with ScrollTrigger updates on its scroll signal. No second smooth-scrolling engine is installed. Next.js handles route changes; effect contexts are reverted and rebuilt on pathname changes.

Motion language: short upward entrances, a restrained red ambient drift, deliberate image parallax, and small directional arrow responses. Effects emphasize hierarchy rather than interrupt reading.

- Brief first-session cinematic name intro; sessionStorage prevents repeat. No progress percentage is fabricated. Pointer events pass through; no content loading gate. Storage failures safely skip it.
- Per-character hero name reveal with transform/opacity stagger.
- Once-only scroll-triggered section entrances.
- Small scroll-scrubbed image parallax.
- Desktop contextual project cursor, preserving the normal system cursor.
- Fine-pointer magnetic action controls with eased return.
- CSS ambient red gradient movement, frosted panels, reflective borders.
- Perspective hover for conceptual product interfaces.
- Project-row symbol reveal, arrow motion, border feedback.
- Fullscreen dialog clip-path entrance.
- Native expanding timeline entries and CSS indicator rotation.
- Capability tag stagger with keyboard-accessible selection.
- Scroll progress line, scroll invitation, footer highlight and native back-to-top anchor.

## Accessibility and lifecycle

`gsap.matchMedia` scopes animated behavior to no-preference motion settings. Reduced-motion CSS handles transitions and keyframes as well. Native content remains visible before initialization. Each route cleanup reverts GSAP contexts, destroys Lenis, removes its ticker callback, kills the progress trigger, and clears the delayed refresh. Pointer listeners and their media-query context are removed on unmount.

Avoid layout animation loops: transform and opacity do most work. Only active pointer events update magnetic controls, and quickTo eases cursor coordinates. Mobile has native scroll and no contextual cursor or magnetic effects. Only three authentic image files are used; non-hero images load lazily through Next Image. No WebGL context, fluid solver, 3D engine, or large effect library is needed for this direction.

## Research and licenses

Reviewed official documentation and examples before implementation:

| Source | Consideration / decision | License / use |
|---|---|---|
| [GSAP repository](https://github.com/greensock/GSAP), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) | Scoped contexts, scrubbed transforms, once-only entrances | Installed GSAP 3.15.0 package declares the GSAP standard no-charge license, **not MIT**. [Terms](https://gsap.com/standard-license/) apply. Package headers retained |
| [Lenis repository and source examples](https://github.com/darkroomengineering/lenis) | GSAP ticker synchronization, native scroll and anchor support | MIT, package LICENSE retained |
| [Motion](https://motion.dev) | Evaluated layout/gesture orchestration | Not incorporated; no redundant engine |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) / [Three.js](https://github.com/mrdoob/three.js) | Evaluated WebGL cost against visual purpose | Not incorporated; CSS/SVG fits this site |
| [Codrops GitHub](https://github.com/codrops), [Demos](https://tympanus.net/codrops/demos/) | Editorial typography, mask and image-transition research | Ideas only; no demo code copied |
| [Aceternity 3D card](https://ui.aceternity.com/components/3d-card-effect) | Examined perspective/hover technique | Original CSS implementation, no copied component |
| [React Bits](https://www.reactbits.dev), [source](https://github.com/DavidHDev/react-bits) | Typography and background effect survey | No source incorporated |
| [Dennis Snellenberg](https://dennissnellenberg.com/) | Portfolio pacing, typography and clear work navigation | Direction research, no site copied |

Actual dependencies: Next.js/React (MIT); Geist (SIL Open Font License); Lucide (ISC); Tailwind CSS (MIT). Exact versions are locked in `package-lock.json`. Installed packages retain upstream license notices. Original portfolio code does not relicense those dependencies or the personal photographs.

## Deliberate limits

No forced pinned scroll scenes or horizontal scroll hijacking. No animated fake business counters. No face distortion. No duplicated animation runtimes. Standard route navigation is retained instead of a brittle shared-element router. The resulting selection provides motion variety without making it necessary for navigation or comprehension.
