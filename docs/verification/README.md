# Local visual and technical verification

BD-01 through BD-04 were verified on 1 December 2026 with system Node `24.23.0`, pnpm `10.34.5`, Astro `7.4.13`, Wrangler `4.169.1`, and the pinned Playwright Chromium. Screenshots show the compiled site served from `dist/` by local Wrangler. They use the bilingual demo content and its non-transactional reservation handoff.

## Comparison with the approved design

| View | Approved reference | Rendered site | Result |
| --- | --- | --- | --- |
| French homepage, `1440px` | [Desktop composition](../design-reference/approved-comps/home-desktop.jpg) | [Browser screenshot](home-desktop.jpg) | Single cream masthead, burgundy booking action and the wide room photograph. The photo starts at the approved `105px`. Alternating food and wine stories and the visit panel retain the approved rhythm. Live headline breaks and panel spacing vary slightly. |
| French homepage, `360px` | [Mobile composition](../design-reference/approved-comps/home-mobile.jpg) | [Browser screenshot](home-mobile.jpg) | Wordmark and booking share the first row. Menu and Visite stay together below, with English at right. The browser masthead is `14px` taller than the comp. The reservation link and intro remain in the initial `360 × 640` viewport. The production crop includes more foreground table and ceiling. |
| French menu, `1440px` | [Menu composition](../design-reference/approved-comps/menu-desktop.jpg) | [Browser screenshot](menu-desktop.jpg) | The full HTML menu keeps the category links, rules, serif dish names, and aligned CAD prices. The wine panel preserves the light tint and landscape photograph. |
| English menu, `360px` | [Typography and color](../design-reference/approved-comps/type-and-color.jpg) | [Browser screenshot](menu-mobile-en.jpg) | Category headings move above their lists. Prices stay legible beside wrapping dish names and descriptions. |
| English Visit and reservation | [Approved design system](../design-reference/approved-visual-design.md) | [Browser screenshot](visit-desktop-en.jpg) | The visit details, sample hours, and clearly labelled demo handoff carry the same type and treatment into the Visit page. |
| Bilingual missing page | [Approved brief](../design-reference/approved-brief.md) | [Browser screenshot](404-mobile.jpg) | The same palette and typography provide distinct links to both homepages. The missing English URL returns HTTP `404`. |

The three [individual production photographs](../asset-provenance.md) carry the same furnishings, lighting, and scene from the approved contact sheet. The review accepted reflow and the wider production framing as nonblocking differences.

## Verification results

- `pnpm check` and `pnpm typecheck` passed. The build emitted six localized routes and a single `404.html` fallback.
- An isolated export of the staged project passed a fresh frozen install, both type checks, and the static build. Its `dist/` matched the project build byte for byte. The export had no sibling Factory directory.
- All **19 Playwright checks** passed against local Wrangler. Coverage includes canonical redirects, all six language and metadata pairs, 404 responses, both keyboard booking flows, menu parity and CAD formatting, `320px` reflow, 44-pixel touch targets, landscape crops, and five axe scans with zero reported violations.
- Visually reviewed the desktop and mobile screenshots against the approved comps. Inspected header and hero geometry at `320`, `360`, `768`, and `1440` CSS pixels. Confirmed visible focus and the expected header tab sequence at desktop and mobile widths.
- Checked the home, English menu, and English Visit at a zoom-equivalent `720px` viewport and `2×` device scale. There was no horizontal overflow. This models the space available at `200%` browser zoom on a `1440px` display. Chromium reported no active animation under reduced motion, and the screenshot pages made no external requests.

## Independent review

The independent reviewer approved the corrected source and six screenshots with no blockers. The correction restored a single desktop masthead, landscape editorial crops, 44 × 44 navigation targets, accessible wordmark text, the homepage menu link, whole-dollar CAD prices, and an explicitly demo-labelled booking focus target. The English Visit heading was shortened to fit narrow layouts. The reviewer also checked the seven built HTML files for local images and alt text, `noindex`, and expected language and canonical metadata.

Browser coverage is local macOS Chromium. Hosted navigation, GitHub runner execution, Cloudflare permissions, and rollback belong to the separately authorized BD-05 stage.
