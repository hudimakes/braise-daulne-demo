# Braise d’Aulne delivery metrics

BD-01 through BD-04, 1 December 2026, Toronto time. These observations are from the local delivery. There is no background tracking.

| Measure | Result | Basis |
| --- | --- | --- |
| Elapsed implementation and verification | About 2 hours from the first production asset written at `00:46:47` to final verification and handoff in the `02:49–02:53` window | Observed file and tool timestamps. The wall time includes the usage-limit interruption. |
| Active work | Roughly 15 minutes across both working windows | Estimate from file and execution checkpoints. Active person-time and concurrent agent time were unavailable. |
| AI usage | Four named subagents plus the coordinator and three built-in ImageGen calls | Observed operations. Per-agent token counts, image cost, and aggregate cost were unavailable. |
| Human interventions | The user installed system Node 24 before execution and resumed the interrupted run after the usage-limit stop | Observed. Contract execution required no additional creative or architecture approval. |
| Agent correction cycles | One integrated correction batch and one independent re-review | Observed. Routine interface coordination before the first integrated build is excluded. |
| Browser checks | First integrated pass `2/17`. Corrected pass `19/19` in `5.5 s` | Measured by Playwright. Two targeted regressions were added for touch targets and landscape crops. |

## Failed checks and recovery

- A noninteractive shell still selected Node 22. Running with the system-installed Node 24 path aligned local commands with the pins.
- Sandbox package resolution failed and sandboxed Chromium could not register its macOS process handshake. Narrow network and loopback/browser approvals enabled installation and local verification. The isolated export also needed registry access when the offline package cache lacked a Tailwind tarball.
- The first integrated browser run exposed duplicate navigation and portrait crops, a wordmark label mismatch, booking-heading and menu-price differences, and horizontal overflow on English Visit. The corrected run verified the intended behavior. The [visual review](verification/README.md) records the observed visual differences and their resolution.

## Simplify the next project

- Check runtime selection, registry access, and browser launch before assigning the scaffold and content contracts.
- Include responsive nav visibility, cropped image geometry, and localized long headings in the first integrated smoke pass.
- Give the implementer the final content property names and approved comps together. Keep the portable design bundle with the project from the first commit.
