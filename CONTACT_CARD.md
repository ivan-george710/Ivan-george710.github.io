# Glass business card

The navbar’s “Let’s talk” and the contact section’s “Start a conversation” open one shared native dialog. Original fallback destinations remain available before JavaScript loads and for modified clicks. Direct email, profile, resume, navigation, project, and page-transition links retain their existing behavior.

`data/portfolio.ts` is the source for the displayed identity, verified profile URLs, role, phone, and email. `components/contact/` contains the provider and reusable trigger. All new styles are scoped in `app/contact-card.css`; the approved global stylesheet and photography are unchanged.

Opening and closing use the existing GSAP dependency. Pointer tilt is capped at 4.5 degrees and restricted to fine pointers without reduced motion. Reduced motion removes the entrance sequence, reflection, tilt, and tactile movement. Native modal semantics make the page inert; explicit Tab wrapping, Escape/button/backdrop dismissal, Lenis pause/resume, fixed-body scroll locking, focus restoration, clipboard feedback, and scoped animation cleanup are included.

## Contact file

`app/Ivan_George.vcf/route.ts` is a force-static GET route generated at build time from the same contact data. It needs no authentication, API keys, external service, or per-request backend work. The response uses `text/vcard; charset=utf-8`, attachment filename `Ivan_George.vcf`, and `nosniff`.

`lib/vcard.ts` writes vCard 3.0 with structured `N`, `FN`, `TITLE`, cell `TEL`, internet `EMAIL`, and separately grouped GitHub/LinkedIn `URL` properties with recognizable `X-ABLabel` labels. It emits CRLF records, escapes TEXT delimiters and newlines, and folds at 75 UTF-8 octets without splitting Unicode code points. No organization is invented. Format references: [RFC 2425](https://www.rfc-editor.org/rfc/rfc2425) and [RFC 2426](https://www.rfc-editor.org/rfc/rfc2426).

The button confirms that the contact file is ready. It cannot confirm an address-book save. Download prompts, URL-label display, and contact-import handoff depend on the browser and contacts application. Import into a real contacts account is not automated as part of QA.

GitHub Pages serves the exported `.vcf` body as a static file and controls its response headers. The download attribute retains the exact filename. Use `CONTACT_STATIC_HOST=1` for transport tests on static hosting; the full Next route-header checks apply only when running the development router. See `DEPLOYMENT.md` for the current hosting setup; the validation below records the original local feature pass.

## Validation

```powershell
npm.cmd run test:contact
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

With a production preview running:

```powershell
$env:CONTACT_TEST_BASE='http://127.0.0.1:3006'
npm.cmd run test:contact
npm.cmd run test:smoke -- http://127.0.0.1:3006
```

The contact tests cover actual identity fields, escaping/property-injection prevention, multibyte folding, CRLF, unsafe URL/phone rejection, and exact response bytes/headers when the preview origin is provided. The existing smoke check covers all 12 pages and 15 internal destinations, including the new download.

Validated locally on 2026-10-30: lint, typecheck, production build, all five contact tests against both development and production, and the production smoke check passed. Chrome offered and downloaded `Ivan_George.vcf`; the 338 downloaded bytes exactly matched the generated response. Desktop review at 1536 pixels and responsive previews at 400 × 785, 360 × 785, and 320 × 568 covered both triggers, button/backdrop/Escape dismissal, copy feedback, focus wrapping, wrapping email text, and short-screen scrolling. Chrome’s Rendering panel confirmed reduced-motion emulation during that check, then returned to “No emulation.” No real phone or contacts-account import is claimed.

Baseline hashes confirm the global stylesheet, photographs, resume, page sources, project components, and dependency lockfile are unchanged. Existing navigation/project/content exports after the identity object are byte-for-byte unchanged. No push or deployment was performed.
