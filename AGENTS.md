# Braise d’Aulne demo site

This repository contains the portable source, references, and build configuration for the fictional restaurant demonstration. The approved design reference is [`docs/design-reference/README.md`](docs/design-reference/README.md); keep implementation decisions aligned with it.

## Local workflow

- Use Node.js `24.23.0` and pnpm `10.34.5` (`.nvmrc` and `packageManager` pin these versions).
- Install reproducibly with `pnpm install --frozen-lockfile`.
- Run `pnpm dev` for the local development server, `pnpm check` for Astro diagnostics, `pnpm typecheck` for TypeScript, and `pnpm build` for the complete static build.
- Run `pnpm serve:dist` to serve `dist/` locally through Wrangler at `127.0.0.1:4173` after building. Run `pnpm test:e2e` when the local Playwright browser is installed.
- Read [`docs/asset-provenance.md`](docs/asset-provenance.md) before replacing images or fonts; retain the required licenses and generation/source records.

## Project boundaries

- Build a static Astro site with localized French and English pages. Keep menu data, site copy, and media in this repository; do not add runtime or build dependencies on Hudimakes Factory.
- The demo reservation handoff is informational and must not send visitors to a real provider or collect reservation details.
- Keep Cloudflare account IDs, credentials, production hostnames, and deployment settings outside this repository. Do not log in, deploy, create remote repositories, or change DNS without separate authorization.
- Use only local or self-hosted assets at runtime. Do not introduce external font, image, analytics, or reservation-provider requests.
