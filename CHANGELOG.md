# Changelog

## Unreleased

- Breaking: the `next` peer dependency floor is raised to 16.5.3, the latest stable release.
  Next.js 16.4.1–16.4.4 are affected by the moderate advisories GHSA-7qx7-33qx-rqx2,
  GHSA-f3mh-rxg3-f5g2, GHSA-pc58-hwjq-p385, GHSA-rhh4-g77r-r9qj, GHSA-vvgp-ww4w-46vf,
  GHSA-vc7v-qv4w-wrv8 and GHSA-mfr8-8qww-v76h.
- Security: dev toolchain updated to x402 2.35, which resolves `viem` 2.58.19 and patched `ws`
  8.23.4 (GHSA-rx28-c24h-x234, GHSA-w7p6-25gg-jppr, GHSA-8862-65x6-997w, GHSA-25qv-j4h4-x525),
  and `minimatch` 11.0.33 (GHSA-p9q2-3w37-w9wr, GHSA-69rp-mmxg-f33g).
- Tooling: type checking and typed linting run on TypeScript 7.1, installed as
  `@typescript/native`. `typescript` is `@typescript/typescript6`, which keeps the TypeScript 6
  compiler API that typescript-eslint and the declaration build still need. ESLint uses
  typescript-eslint's experimental `tsgo` backend.
- `CHANGELOG.md` now ships in the package, and the README links to it and to GitHub Releases.
- Each release tag creates a GitHub release whose notes are that version's section of this file.

## 0.3.0

- Breaking: Node 26 is now the minimum (`engines` `>=26`); Node 22 and 24 are no longer tested or
  supported. Builds target Node 26.
- Security: dev toolchain updated to clear the vite dev-server remote code execution
  GHSA-p4f5-76q4-ffq7 and cross-spawn command injection GHSA-ghv9-86vm-4v8m. x402 2.34 and
  `@solana/kit` 8.7 resolve patched `viem` and `ws` (GHSA-37g9-w4hg-h9qr).

## 0.2.0

- Breaking: peer dependency floors raised to `next` 16.4.1, `@x402/*` 2.30.0 and `@solana/kit`
  8.0.0. Earlier versions are affected by security advisories or are not supported by x402 2.30.
- Security: excludes the Next.js remote code execution advisories GHSA-2464-fhr4-w9xw and
  GHSA-673q-mjm6-r5xr, the Next.js denial of service GHSA-p3m5-59mp-jv5r, and the Zod memory
  exhaustion GHSA-mrhx-c7xc-m3w5 that reaches x402 below 2.30.

## 0.1.3

- Tested on Node 22, 24 and 26; developed on Node 24 LTS. Node 22 remains the minimum.

## 0.1.2

- README: receive USDC once on every network you accept before going live — without a USDC
  account at your address every payment fails (`invalid_exact_svm_transaction_simulation_failed`
  on Solana).
- README: behind a reverse proxy or in a container, hand the gateway a request on your public
  origin, or the payment request names an internal host.

## 0.1.1

- README: bundled builds (Next.js, webpack, esbuild) need every x402 peer installed, including
  `@x402/evm`, `@x402/svm` and `@solana/kit`, even for networks you don't accept.
- README: use `@solana/kit` 6.8 or newer with TypeScript 6.
- First release published by CI through npm Trusted Publishing, with provenance.

## 0.1.0

First release.

- Crawler catalogue classified by purpose: training, AI search, AI user-triggered, search engine.
- Next.js `proxy.ts` gateway and Express / NestJS middleware, in `block` or `x402` mode.
- x402 on EVM networks (Base, Ethereum, Polygon, Arbitrum, Avalanche) and Solana, several at once.
- robots.txt rules and renderer; nginx user-agent map generator; `brooksfleet-402-gateway` CLI.
- Brooksfleet Source-Available License 1.0.
