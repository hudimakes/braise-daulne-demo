# Hosted releases

BD-05 preparation started on 1 December 2026. The [local verification record](verification/README.md) covers the approved site. The hosting target is Cloudflare Workers Static Assets on `workers.dev`.

## Current record

| Check | Result |
| --- | --- |
| Local release input | Baseline `35f3378` passed BD-01 through BD-04. |
| GitHub ownership | The GitHub CLI resolved to `hudimakes`. The proposed public project is `hudimakes/braise-daulne-demo`. The read-only lookup returned not found or inaccessible. |
| Cloudflare ownership | Wrangler authenticated to the existing Hudimakes account. The proposed `braise-daulne-preview` and `braise-daulne-demo` Workers both returned not found or inaccessible in read-only checks. |
| Static packaging | Pinned Wrangler `4.169.1` read 23 files from `dist/` in dry-run mode and found zero bindings. |
| Workflow verification | `actionlint` and Node syntax checks passed. Sixteen local fixture scenarios passed, including preview receipt creation, rejection of mismatched artifacts and disabled production, promotion, and version rollback. GitHub, Wrangler, and HTTP calls were simulated for these scenarios. |
| Browser regression checks | All 19 Playwright checks passed against loopback Wrangler using the existing Chromium cache. Earlier attempts stopped at sandbox loopback permissions and the default empty browser cache. |
| Independent review | The reviewer verified two corrections. Promotion requires a receipt from the preview publisher after smoke passes, and production requires an explicitly enabled, owner-approved job on `main`. The actual GitHub environment settings still require hosted verification. |
| Hosted state | Bootstrap and first preview authorization requested. Production promotion and the rollback drill are separately authorized operations. |

## Owner setup

1. Seed the public repository on `main` with the approved source and reviewed workflow definitions. Protect `main` with verified PR checks and restricted direct pushes. Confirm owner control of branch and environment settings. Open a same-repository PR for the first preview so it can be reviewed before merge and promotion.
2. Bootstrap two Workers in the Hudimakes account, one for preview and one for production. Use separate tokens with `Editor` access to their own Workers. Cloudflare’s documented Worker `Editor` can deploy to that Worker. Keep bootstrap privileges separate. [Cloudflare Worker authorization](https://developers.cloudflare.com/workers/authorization/workers/)
3. Configure GitHub environments `preview` and `production`. Restrict both to `main`, give production a required owner reviewer, and disallow administrator bypass. If the owner is the sole reviewer and also dispatches, configure GitHub to allow that person to approve the pending job. Verify these settings before adding any scoped token. After separate production authorization, set the production-only variable `PRODUCTION_ENABLED` to `true` and add the distinct production token directly to that environment. [GitHub environment controls](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)

| Location | Setting | Value |
| --- | --- | --- |
| Repository Actions variables | `SITE_URL`, `PREVIEW_WORKER_NAME` | Production HTTPS origin used to build both the preview and production artifact, and the expected preview Worker name. |
| `preview` environment variables | `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_WORKER_NAME`, `PREVIEW_ORIGIN` | Existing account, preview Worker, and its HTTPS origin. |
| `production` environment variables | `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_WORKER_NAME`, `PRODUCTION_ORIGIN` | Existing account, production Worker, and the same origin used by `SITE_URL`. |
| `production` environment variable | `PRODUCTION_ENABLED` | Set to `true` after separate production authorization. Leave unset at repository scope. |
| Each environment’s secrets | `CLOUDFLARE_API_TOKEN` | Distinct account token with `Editor` access on that environment’s Worker. |

## Preview, production, and recovery

Dispatch the preview workflow from `main` with `pr_number`. It builds the current open same-repository PR head without deployment credentials. After hosted smoke passes, the publisher uploads an immutable receipt binding the candidate SHA and tree, run, artifact ID and digest, and Worker version. Record those details for sign-off. When a new run replaces the stable preview URL, use the new run and version for sign-off.

For production, dispatch `promote` from protected `main` with `preview_run_id`, `artifact_id`, and `artifact_digest` copied from the approved preview summary. The release checks the publisher receipt and matches the merged tree to the reviewed tree before and after the approval gate. If content changed, validate and preview the new candidate before promotion. Approve the pending production job only after the recorded preview, artifact identity, and current release target agree.

Smoke-check both locale roots, a deep path, a referenced asset, and a real HTTP 404. Record the production Worker version before preparing the separately approved harmless second release and rollback drill. For recovery, dispatch the release workflow with `operation` set to `rollback` and `rollback_version_id` set to the recorded known-good version. Repeat the smoke checks and preserve both version records. [Cloudflare rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
