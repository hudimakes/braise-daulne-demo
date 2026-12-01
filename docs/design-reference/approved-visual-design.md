# Braise d’Aulne visual design review

**An evening in Verdun.** The final visual design and wordmark A were approved on 1 December 2026. These static French-language compositions are the visual reference for implementation. The autumn menu, prices, and hours are illustrative. The [approved project brief](approved-brief.md) defines the bilingual scope.

| Review artifact | What to inspect |
| --- | --- |
| [Full desktop homepage](approved-comps/home-desktop.jpg) | At a `1440px` canvas, the cream masthead and burgundy booking action sit above a cinematic room image. The introduction, alternating food and wine sections, and compact visit panel take the page from atmosphere to practical information. |
| [Full mobile homepage](approved-comps/home-mobile.jpg) | At a `360px` canvas rendered at 2×, the first row contains the wordmark and **Réserver**, with Menu, Visite, and language visible on the second. The room uses a tighter crop and the editorial sections follow in reading order. |
| [Representative menu page](approved-comps/menu-desktop.jpg) | A photo and seasonal title lead to visible category links, then straight, ruled rows of dishes with descriptions and aligned CAD prices. A curated wine section and final reservation action complete the journey. |
| [Typography and color specimen](approved-comps/type-and-color.jpg) | See the actual typefaces, wordmark, body copy, reservation action, price treatment, core colors, and tinted section surface together. |
| [Photography contact sheet](approved-comps/photography-contact-sheet.png) | Three images from a single generated study show the room, a wood-fired squash dish, and a wine pour. The walnut table, glassware, olive bench, and amber light carry across the set. |

## Design decisions

- **Typography.** Cormorant Garamond Semibold for editorial titles and the wordmark, with the true semibold italic for *d’Aulne*. DM Sans Regular and Semibold for body, navigation, and prices. The homepage title is `107/84px` at desktop and `65/53px` at mobile in the comps. Preserve French accents, readable body sizes, and tabular, nonbreaking prices. [Cormorant project](https://github.com/CatharsisFonts/Cormorant) · [DM Sans source](https://github.com/google/fonts/tree/main/ofl/dmsans)
- **Color.** Cream `#F5EEE2` is the main surface, burgundy `#641F31` carries the wordmark and actions, olive `#545B3B` is for secondary information, and charcoal `#251F1D` is for reading. Use paper `#FCF8F0` for the booking label and a quiet warm tint `#EDE1D3` for the visit and wine sections. Use `#CBBEAD` for decorative rules.
- **Composition.** The desktop page frames the room with `54px` side gutters and an approximately `2.6:1` crop. The mobile image is edge to edge at approximately `4:3`, with `24px` reading gutters. Use a crop near `2:1` between these sizes as room detail permits. At `320px`, let the wordmark scale down to preserve space for the booking action. Let the photography carry the visual texture. Keep the menu category headings to the left on desktop and above their sections at narrow widths, with the price beside the serif dish name and the description below it.
- **Behavior to verify after implementation approval.** At `360 × 640` in French and English, the reservation action and the start of the introduction should be visible. Check `320px` reflow, `768px` and desktop layouts, `200%` text resize, keyboard focus, and the localized reservation handoff. Use visible focus and short color transitions with reduced-motion support. Typography, layout, and photo crops are reviewable from the comps. Navigation, behavior, and browser accessibility require rendered verification.

## Photography provenance

The contact sheet was made with the built-in ImageGen tool for this design review. The comps place crops from that same sheet. Retain the room view as the reference when creating final, individually composed production photographs.

<details>
<summary>ImageGen prompt</summary>

```text
Use case photorealistic-natural. Create one LANDSCAPE photographic contact sheet, perfectly edge-to-edge with exactly three rectangular photos of the same fictional Verdun, Montreal neighborhood bistro on the same evening. Absolutely no type, framing, gutters, borders, collage overlaps, graphics, logos or watermark. Strict geometry: TOP photograph spans full width and exactly the top 60 percent of the canvas. BOTTOM 40 percent has exactly two equal-width photos, left and right, joined on the exact center. Clean straight panel edges so the photographs can be placed independently in design-review layouts. Photographs, no drawings.
Top photograph: lived-in intimate contemporary Montreal bistro from seated eye level across a near walnut table, 28mm editorial lens, wide horizontal composition. Small cream ceramic plate, two thin-stemmed glasses and low candle on the near table, natural evening service beyond, softly blurred diners and one server seen from the side, dark walnut trim, warm limewash walls, muted olive banquette, soft amber globe sconces and dark window with muted blue dusk. Modest proportions, genuine neighborhood warmth. Center 45 percent of this photo has a clearly composed view down the room that also works in a narrower mobile crop. Soft warm light but enough exposure to read olive and cream, true-to-life color, photographic grain, rich detail without glossy advertising treatment. An opening hero for a cream website, no sky or exterior.
Bottom left: 50mm close editorial photo of a guest-height plate of wood-fired squash with brown butter, crisp sage and tiny roasted seeds on an off-white ceramic plate, server's hand setting it on the SAME walnut table, repeat the olive, limewash and amber warmth softly in background. Thoughtful bistro food, natural imperfect plating.
Bottom right: 50mm close editorial photo of one server's hand pouring a small amount of ruby natural wine into a simple thin-stemmed glass on the SAME walnut table, olive upholstery and amber sconce softly present, clear stem and natural anatomy. No readable label. All shots at the same believable bistro, no fancy gold, loud styling, high contrast teal-orange grade, artificial smiles or stock-photo posing. Aim for quiet, sophisticated magazine photography, each frame has a clean distinct subject and a cohesive exposure.
```

</details>
