# Asset provenance

This record travels with the demo repository so the site can be built and maintained without access to the design workspace. All website photography and type files are stored locally; the published pages do not request assets from an external font host or image service.

## Production photography

| Local asset | Dimensions | Source and generation record | Use |
| --- | ---: | --- | --- |
| `src/assets/images/dining-room.webp` | 1536 × 1024 | Generated with OpenAI ImageGen on 1 December 2026. Expanded from the approved top panel of [`photography-contact-sheet.png`](design-reference/approved-comps/photography-contact-sheet.png); prompt: [`production-photo-prompts.md`](design-reference/production-photo-prompts.md). | Dining-room hero, composed to support the wide desktop and closer mobile crops. |
| `src/assets/images/wood-fired-squash.webp` | 1635 × 962 | Generated with OpenAI ImageGen on 1 December 2026. Expanded from the approved lower-left panel of [`photography-contact-sheet.png`](design-reference/approved-comps/photography-contact-sheet.png); prompt: [`production-photo-prompts.md`](design-reference/production-photo-prompts.md). | Seasonal menu and food feature. |
| `src/assets/images/wine-pour.webp` | 1586 × 992 | Generated with OpenAI ImageGen on 1 December 2026. Expanded from the approved lower-right panel of [`photography-contact-sheet.png`](design-reference/approved-comps/photography-contact-sheet.png); prompt: [`production-photo-prompts.md`](design-reference/production-photo-prompts.md). | Natural-wine feature. |

The approved contact sheet established the restaurant's photographic continuity. The prompts preserve its framing, walnut table, olive upholstery, warm plaster and amber light while expanding each panel into an individual image. The original generated contact sheet is retained as a design reference; production images were generated separately at larger dimensions. These are AI-generated fictional scenes, not documentary photos of a real restaurant. Their use is subject to the applicable OpenAI service terms in effect when generated; no third-party stock-photo licence or photographer credit was supplied or used.

## Typefaces

The four static Latin WOFF2 files were copied from the public `fontsource/font-files` repository. The Git blob IDs below identify the exact upstream file content; local filenames are normalized for the site. Copyright notices and the SIL Open Font License 1.1 are included in [`src/assets/fonts/OFL.txt`](../src/assets/fonts/OFL.txt).

| Local file | Typeface and face | Upstream file | Exact upstream Git blob |
| --- | --- | --- | --- |
| `src/assets/fonts/cormorant-garamond-600.woff2` | Cormorant Garamond, 600 upright | [`cormorant-garamond-latin-600-normal.woff2`](https://github.com/fontsource/font-files/blob/main/fonts/google/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2) | `937e0149bfe17cf17eab23524054f4d480031c6a` |
| `src/assets/fonts/cormorant-garamond-600-italic.woff2` | Cormorant Garamond, 600 italic | [`cormorant-garamond-latin-600-italic.woff2`](https://github.com/fontsource/font-files/blob/main/fonts/google/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2) | `070e7bdf164ad047b6712308d56da8ee1def9b8d` |
| `src/assets/fonts/dm-sans-400.woff2` | DM Sans, 400 upright | [`dm-sans-latin-400-normal.woff2`](https://github.com/fontsource/font-files/blob/main/fonts/google/dm-sans/files/dm-sans-latin-400-normal.woff2) | `0b8bc556cf4b4cbd5c82418947a159f9aaa3c6cc` |
| `src/assets/fonts/dm-sans-600.woff2` | DM Sans, 600 upright | [`dm-sans-latin-600-normal.woff2`](https://github.com/fontsource/font-files/blob/main/fonts/google/dm-sans/files/dm-sans-latin-600-normal.woff2) | `5e39dbc959ff4cb85134d5666d5251aa54b430ad` |

The license notices are from the Google Fonts family sources: [Cormorant Garamond OFL](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt) and [DM Sans OFL](https://github.com/google/fonts/blob/main/ofl/dmsans/OFL.txt). The web fonts are bundled with the site and introduce no runtime request to Fontsource or Google Fonts.

## Design-only reference images

The approved desktop homepage, mobile homepage, menu, typography and color specimen, photography sheet and wordmark study are kept in [`docs/design-reference/approved-comps/`](design-reference/approved-comps/). They are review references, not runtime assets. The portable [`design-reference/README.md`](design-reference/README.md) explains how they inform the shipped pages.
