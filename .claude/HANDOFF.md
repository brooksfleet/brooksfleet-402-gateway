# Handoff — 2026-11-06 16:15 +07

> **Pending (2026-11-30):** ticket tracking moved from Jira to OpenProject. Read `.claude/OPENPROJECT_MIGRATION.md` first and do what it says.

## Now

0.2.0 is published to npm as `latest` via tag `v0.2.0` on `main` (`800d912`). It carries the
2026-11-06 dependency audit (PR #10): critical Next.js RCE advisories cleared, `tsup` 9,
`@types/node` 26, and raised peer floors (`next >=16.4.1`, `@x402/* ^2.30.0`,
`@solana/kit >=8.0.0`). TypeScript stays on 6.0.3. No work is in progress.

## Branches

| Branch | Merged? | Unpushed | Dirty | Note |
| ----------------------------------------- | ------- | -------- | --------- | ----------------------------------------------------- |
| `development` | — | 0 | see below | at `8037274` |
| `main` | — | 0 | — | local at `9b21b5e`, 6 behind `origin/main` (`800d912`) |
| `origin/security-audit/2026-11-06-155238` | yes | — | — | remote only; PR #10 merged, branch not deleted |

`origin/main` is 4 merge commits ahead of `origin/development`, with identical file trees.

Uncommitted: `.claude/HANDOFF.md` (this file, modified). `.claude/jira.json` exists locally and
is gitignored.

## PRs (GitHub)

| PR | Branch | Target | CI | State |
| --- | ---------------------------------- | ------------- | ------- | ------ |
| #10 | `security-audit/2026-11-06-155238` | `development` | success | merged |
| #11 | `release-0.2.0` | `development` | success | merged |
| #12 | `development` | `main` | success | merged |

PRs #1–#9 merged earlier. No open PRs.

## Releases (npm `brooksfleet-402-gateway`)

| Version | Tag | Publish run | On registry |
| ------- | -------- | -------------------- | ------------- |
| `0.2.0` | `v0.2.0` | success, 42192538394 | yes, `latest` |
| `0.1.3` | `v0.1.3` | success, 39024759218 | yes |

Provenance is attached to 0.2.0. Earlier tags: `v0.1.2`, `v0.1.1`, `v0.1.0`.

Publishing needs no manual approval on npmjs.com: the owner approved nothing for 0.2.0, and it
reached `latest` within about 2 minutes of the publish run.

## Repo protection

| Ruleset | Required checks |
| -------------------------------- | ----------------------------------------- |
| `Protect development` (25072745) | `test (22)`, `test (24)` |
| `Protect main` (25072747) | `test (22)`, `test (24)`, `source-branch` |

`test (26)` runs in CI but is not a required check.

## Jira

| Key | Summary | Status (verified 16:14 +07) |
| ------ | -------------------------------------------------------------------------------- | --------------------------- |
| BRO-53 | DX - brooksfleet-402-gateway 0.1.3: release tested on Node 22, 24 and 26 | Done |
| BRO-52 | DX - brooksfleet-402-gateway: develop on Node 24 LTS, test Node 26 in CI | Done |
| BRO-51 | DX - brooksfleet-402-gateway 0.1.2: receiving USDC account and proxy origin | Done |
| BRO-50 | INFRA - Document the receiving USDC account and the devnet test payment | QA |
| BRO-49 | INFRA - Log x402 crawler payment outcomes | QA |
| BRO-48 | INFRA - x402 payment request exposes the container host as resource URL | QA |
| BRO-47 | INFRA - Charge AI training crawlers via x402 on Solana devnet | QA |
| BRO-46 | DX - brooksfleet-402-gateway: shared package that makes AI training crawlers pay | Done |

BRO-47 to BRO-50 belong to this repo (confirmed by the owner 2026-11-06) and are still in QA.

The audit and the 0.2.0 release have no Jira ticket.

## Migrations

none — npm library, no database.

## Open issues

- `npm audit`: 10 moderate, all from `minimatch` GHSA-g3hv-75wg-m249 (dev-only). The fix is in
  11.0.1; `eslint` and `typescript-eslint` require 10.x.
- `.github/workflows/ci.yml:39` runs `npm audit --audit-level=high --omit=dev`. The package has no
  runtime dependencies, so this step audits nothing.
- TypeScript 7 is blocked: `typescript-eslint` 8.72.1 rejects it, and the `tsup` build exited 1 in
  a scratch trial.
- `security-audit/audit-2026-11-06-155238.html` shows commit `21b3450`, the hash before the amend.
  The commit is `e818768`.
- `package-lock.json` must be regenerated under Node 22 (npm 10). The 0.2.0 lockfile no longer has
  the nested `@x402/svm` → `typescript` entry, and `npm ci` passes on 22, 24 and 26.

## Unverified

- The cause of the `tsup` failure under TypeScript 7: the error message was not captured.
