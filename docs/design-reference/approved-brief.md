# Braise d’Aulne project brief

**Brief and creative direction approved on 30 November 2026. Final visual design and wordmark A approved on 1 December 2026.** The [approved comps](approved-visual-design.md) govern the visual implementation. Repository operating commands and acceptance checks are recorded in its top-level README.

## Business and objective

Braise d’Aulne is a fictional neighbourhood restaurant in Verdun focused on seasonal ingredients, wood-fired cooking, and natural wines. It pairs refined food with the ease of a neighbourhood bistro. Prioritize local professionals, couples, and groups of friends aged 25–50 planning an evening out. French is the primary operating language, with equal access to the site’s content and actions in English.

Reservations are the business objective. The site gives diners a sense of the room and the food, makes the seasonal menu easy to read, and makes **Réserver / Reserve** visible on the mobile landing screen. A real restaurant uses its external reservation platform. The pilot succeeds when a diner can reach a clearly labelled, non-transactional demo handoff in either language.

## Launch scope and acceptance

| Page | French / English | Content in order |
| --- | --- | --- |
| Home | `/` and `/en/` | Show the atmosphere, make the reservation action prominent, and keep the menu easy to find. |
| Menu | `/menu/` and `/en/menu/` | Publish the full seasonal food menu in HTML with prices and descriptions, grouped into starters, mains, and desserts. Explain the natural-wine approach and show a curated selection. Provide a path to reserve. |
| Visit | `/visite/` and `/en/visit/` | Describe the Verdun setting and dining experience, give practical visit information, and make the reservation path easy to find. |
| 404 | Shared fallback | French and English recovery copy with equal-weight, explicitly labelled links to each home page. Serve it with HTTP 404. |

- The booking action stays visible without opening navigation on a phone. The proposed handoff targets `/visite/#reservation` or `/en/visit/#reservation`, with a clearly labelled demo heading, a short explanation of the external provider, and a link back to the menu. Verify that keyboard users reach the handoff in the active language. Display the fictional-demo notice in both languages and label illustrative prices and hours.
- Locale switching stays on the equivalent page. Both language versions contain the same seasonal dishes and prices. Menu rows stay readable as descriptions wrap, at `320px` reflow and `200%` text resize.
- Review rendered layouts at `360px`, `768px`, and `1440px`. Verify keyboard operation, visible focus, appropriate image alternatives, and reduced-motion behavior. Verify the paired canonical and `hreflang` values, localized metadata, and a real HTTP 404.

## Content and operating ownership

Hudimakes creates the complete sample menu and CAD prices, the curated wine selection, French and English copy, a simple identity and wordmark, and original AI-generated photography. The images form one believable restaurant shoot. The room, food, and wine need to look like they belong to the same place. Record the source and usage terms of publishable assets and fonts before the public release.

In the managed-service scenario, the restaurant owner supplies seasonal menu changes. Hudimakes formats and translates them, updates the site, and obtains the owner's approval on both language versions before publication. Hudimakes owns the publishing workflow. The client sends changes through the agreed service channel.

This is a managed static pilot using a public Hudimakes GitHub repository and the existing Hudimakes Cloudflare account. A `workers.dev` production hostname meets the demo requirement. The proposed indexing policy is `noindex` for the demo and previews, with access through a direct or portfolio link.

## Approved creative direction

**An evening in Verdun.** A cream masthead keeps the restaurant name and booking action above a large, still photograph taken from table height during evening service. Follow the photograph with a short introduction to wood-fired cooking and natural wine, then close-ups of food and wine and practical visit information. Use expressive serif headlines, editorial whitespace, and subtle paper texture in a few details.

- **Beba, Verdun.** Carry forward the intimate, authentic photography and sense of being in the restaurant. Build enough editorial hierarchy to give Braise d’Aulne a distinct voice. [Beba](https://restaurantbeba.ca/)
- **Bar St-Denis, Montréal.** Carry forward the confident typography, generous whitespace, and readable menu. Bring more warmth and intimacy to the composition. [Bar St-Denis](https://www.barstdenis.com/)
- **Buvette.** Carry forward the paper and ink texture in small typographic details. Keep the overall composition contemporary. [Buvette](https://ilovebuvette.com/)

### Wordmark and typography

**A — Mixed-case signature.** Set upright **Braise** and italic *d’Aulne* on one baseline, with optical spacing and a curly apostrophe. The [wordmark study](approved-comps/wordmark-study.png) records the original exploration. The current review uses Cormorant Garamond Semibold and DM Sans.

### Layout, photography, and interaction

| Area | Direction |
| --- | --- |
| Color | Warm cream `#F5EEE2`, charcoal `#251F1D`, burgundy `#641F31` for the wordmark and booking action, muted olive `#545B3B` for supporting details, and lighter paper `#FCF8F0` for a secondary surface. Use a cream label on the burgundy action. |
| Opening | Desktop has the wordmark at left and navigation and booking at right. Mobile gives the wordmark and booking the first row, with Menu, Visit, and the language switch in a second row. Let the photo span the mobile width around `4:3`; use a wide crop around `2.6:1` on desktop. At `360 × 640`, check that name, booking, room, and the start of the introduction are visible in both languages. |
| Menu | Use visible category links and linear sections. Give dish names room to wrap beside right-aligned tabular prices, with descriptions on their own line. Follow the food menu with the wine approach and a curated selection. |
| Photography | Generate the dining-room image first as a reference for the asset set. Carry the same walnut tabletop, muted olive upholstery, warm plaster, glassware, and amber practical light through the room, dish placement, and wine pour. Compose for the room to read in both crops and keep text in the cream masthead and introduction. |
| Motion | Use short color or underline transitions for link and button feedback, with instantaneous state changes when reduced motion is requested. Keep focus visible and use still photography in the opening. |

Use the layout, type, and photography in the [approved visual design](approved-visual-design.md). The autumn menu, prices, and hours in the comps are sample content.

## Implementation boundaries

Use Astro static output and typed local modules for editable business details, hours, menu entries, and localized copy. Give each menu item a stable key and a shared numeric price. Keep page layouts separate from that data and use one explicit route-pair map for navigation and metadata. Set document languages to `fr-CA` and `en-CA`, add self-canonical production URLs and reciprocal `hreflang` for each page pair, and use localized titles, descriptions, and share metadata. Give the English recovery copy its own `lang` on the shared 404. Use Astro, HTML, and CSS for the interaction scope.

## Milestones and acceptance

| Milestone | Acceptance |
| --- | --- |
| 1. Initialize the demo | Final design approval is recorded. Initialize the local project and verify its pinned runtime and package manager. Remote repository creation and Cloudflare bootstrap have separate authorization gates. |
| 2. Implement and independently review | Confirm French and English copy, initial imagery, and asset rights. Implement on a feature branch against the approved brief. A separate reviewer checks the visual direction, locale pairing, accessibility, and scope. PR Actions pass frozen install, `astro check`, a static build, and Playwright checks for the approved reservation and menu journeys, paired language navigation, key metadata, and the real 404. Perform the rendered and keyboard checks above. |
| 3. Preview before merge | Publish the validated PR candidate from a trusted workflow with an isolated publishing job. Record the preview URL, reviewed candidate SHA, and Actions run. The owner reviews both languages before merging. Revalidate and obtain a new sign-off if the candidate changes. Apply the preview credential decision below. |
| 4. Release and verify recovery | Following explicit production authorization, deploy through Actions to `workers.dev` under the verified release gate. Record the released SHA, Worker version, run, and smoke results. Check both home pages, a deep route, a linked asset, and an unknown path. Publish a harmless second release, then roll back to the first version and repeat the smoke checks. Record the restored version and reconcile the branch with the live content. [Cloudflare rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) |
| 5. Extract and rehearse | After a verified demo release and recovery drill, extract the reusable Astro baseline and write the runbook from the observed delivery. A new project generated from the starter builds and passes its checks independently, using its own config and credentials. Strip the demo copy, brand, imagery, and account settings. |

Record elapsed delivery time, active work, AI usage where available, correction cycles and their causes, and human intervention time against the release evidence. Use the record to decide which procedures to standardize.

The client discovery pilot surfaced a change from menu-first to reservations-first and clarified responsibility for seasonal bilingual updates. The interview guide explicitly checks where an external handoff ends and what the site can verify.

### Preview and release gate

Native Worker Previews can publish PR assets with `wrangler preview`. Cloudflare’s external CI example calls for Workers Scripts edit permission. Its Worker Editor role also permits production deployment to that Worker. Use native previews on the production Worker only if authorized bootstrap proves a preview credential can publish a preview while being denied production deployment and route changes. Otherwise use a separate preview Worker with its own scoped token and one stable URL if that covers review. Keep build and test jobs free of deployment credentials. The publisher takes its configuration from the protected branch and deploys only the validated static artifact. [Cloudflare preview CI examples](https://developers.cloudflare.com/workers/previews/examples/) · [Worker permissions](https://developers.cloudflare.com/workers/authorization/workers/)

The target is feature branch → independent review and PR validation → preview → owner sign-off → authorized merge → automatic production release and smoke verification. Enable merge-to-deploy only after the owner verifies protected `main`, required checks, restricted production secrets, and a human-only merge path that agents and CI cannot bypass. Require that the released content matches the preview approval. If merge alone cannot enforce the boundary, use an owner-only production dispatch from protected `main`. Keep production credentials isolated and confirm who can dispatch and rerun the release before enabling it. [GitHub protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) · [Deployment environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)
