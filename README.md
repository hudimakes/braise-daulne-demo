# Braise d’Aulne

A fictional bilingual restaurant in Verdun. The source, content, fonts, photographs, and approved [design reference](docs/design-reference/README.md) are kept in this repository. The site builds to `dist/` as plain static assets.

[Browser screenshots and verification](docs/verification/README.md) · [Delivery metrics](docs/delivery-metrics.md)

## Local preview

Use the system Node version in `.nvmrc` and pnpm version in `packageManager`. With `nvm` installed, run `nvm use` from this repository.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm serve:dist
```

Open `http://127.0.0.1:4173/` for French or `http://127.0.0.1:4173/en/` for English. The preview uses local Wrangler so directory URLs and HTTP 404 behavior match the intended host. `pnpm dev` is available for editing with hot reload.

## Maintenance and verification

- Update French and English page copy in `src/data/site.ts`. Update both translations for each dish and its shared integer CAD price in `src/data/menu.ts`.
- Use the [design reference](docs/design-reference/README.md) when changing page presentation. Record new photo or font sources in [asset provenance](docs/asset-provenance.md).
- Run `pnpm check`, `pnpm typecheck`, `pnpm build`, `pnpm exec playwright install chromium`, and `pnpm test:e2e`. The pull-request workflow performs validation with the same runtime pins. An existing compatible Chromium can be supplied to local Playwright with `PLAYWRIGHT_CHROMIUM_EXECUTABLE`.

## Hosting and handover

The [hosted release record](docs/releases.md) tracks BD-05 setup and release evidence.

Set `SITE_URL` to the owned HTTPS production origin, then run `pnpm build`. The local `.invalid` default is for validation builds. `wrangler.jsonc` defines the Cloudflare Static Assets directory and routing. Once the Worker and release workflow are authorized, the trusted release job runs `pnpm exec wrangler deploy` against the approved build with its own scoped account credentials supplied by the platform. Confirm the actual Worker name, production hostname, review gate, and preview credential isolation before enabling that workflow.

For another static host, publish the contents of `dist/` with directory indexes, trailing-slash URLs, and `404.html` served with an HTTP 404 status. Keep the demo's `noindex` policy and verify French and English entry points and booking handoffs. The reservation action reaches a local demo notice, which leaves reservation processing to a separately owned provider in a real client engagement.
