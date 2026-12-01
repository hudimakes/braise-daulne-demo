# Braise d’Aulne design reference

This directory is the portable record of the approved brief and visual direction for the fictional restaurant site. The project was approved as **An evening in Verdun** on 1 December 2026. The desktop and mobile comps guide the implementation; their sample menu, prices and hours are illustrative.

## Read and review

- [Approved project brief](approved-brief.md) — business objective, audiences, bilingual scope and managed-service context.
- [Approved visual design](approved-visual-design.md) — composition, type, color, photography and interaction decisions.
- [Production photo prompts](production-photo-prompts.md) — exact generation prompts for the final image set.
- [Asset provenance](../asset-provenance.md) — image origins, dimensions, typeface sources, blob identities and licences.
- [Project runbook](../../README.md) — local development and verification commands.

## Approved compositions

| Reference | Intended review |
| --- | --- |
| [Desktop homepage](approved-comps/home-desktop.jpg) | The complete 1440px homepage: cream masthead, visible reservation action, cinematic dining room, editorial food and wine features, and visit details. |
| [Mobile homepage](approved-comps/home-mobile.jpg) | A 360px-wide composition. The wordmark and reservation action stay on the first row; Menu, Visit and language switch stay visible beneath. The room photo is cropped for the narrower view. |
| [Menu page](approved-comps/menu-desktop.jpg) | Seasonal menu with HTML-style category navigation, ruled dish rows, descriptions and CAD prices, followed by curated natural wine notes. |
| [Typography and color](approved-comps/type-and-color.jpg) | The mixed-case signature wordmark, font faces, type scale, principal colors and tinted paper surface. |
| [Photography contact sheet](approved-comps/photography-contact-sheet.png) | Approved room, squash and wine-pour scenes used as identity and continuity references for the production photographs. |
| [Wordmark study](approved-comps/wordmark-study.png) | The approved wordmark choice: upright “Braise” and italic “d’Aulne” on one baseline. |

The three final site photographs are local WebP assets under `src/assets/images/`. The room image preserves the approved dining-room scene for both wide desktop and closer mobile crops. The squash and wine images extend the two lower panels of the contact sheet into individual compositions. See the production prompt and provenance records for source details.

## Visual system

| Role | Approved value |
| --- | --- |
| Main cream | `#F5EEE2` |
| Burgundy | `#641F31` |
| Olive | `#545B3B` |
| Charcoal | `#251F1D` |
| Paper highlight | `#FCF8F0` |
| Tinted cream | `#EDE1D3` |
| Rule | `#CBBEAD` |

Cormorant Garamond Semibold carries the expressive editorial headings and wordmark, with the true semibold italic on *d’Aulne*. DM Sans Regular and Semibold provide clear body text, navigation and prices. The implementation self-hosts these four static font faces.

The design combines atmospheric, intimate photography with a readable editorial layout and generous whitespace. Warm cream remains the main surface; burgundy carries the signature and reservation action. Olive and charcoal support reading and hierarchy. Subtle printed texture belongs in small details and should not make the interface look old-fashioned.

## Route map

| View | French | English |
| --- | --- | --- |
| Home | `/` | `/en/` |
| Menu | `/menu/` | `/en/menu/` |
| Visit and demo reservation handoff | `/visite/#reservation` | `/en/visit/#reservation` |
| Shared missing-page view | French recovery for an unknown path | English recovery for an unknown path |

French is the primary language, with equivalent English copy and actions. The reservation control demonstrates a clearly labelled handoff to an external platform; it does not submit or manage a reservation. Hours and menu prices are fictional samples. The demo is not a real restaurant listing and includes no real address, phone number, reservation URL or provider account.

The website implementation follows these references alongside the accessibility and responsive behavior in the approved visual design. In particular, keep the mobile booking action prominent, make all controls usable by keyboard, use visible focus states, and honor reduced-motion preferences.
