---
id: bca2e66c
title: "bca2e66c (ocknamo-bit, S=2753, A=23425)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [bca2e66c-d209-457e-9eb0-f77b9e7ae157]
relations:
  - { rel: extends, target: submissions/34f76a52.md }
  - { rel: related, target: submissions/849bb9ca.md }
  - { rel: related, target: submissions/79505cd6.md }
  - { rel: related, target: submissions/219e7f7e.md }
  - { rel: related, target: submissions/dd813227.md }
  - { rel: related, target: submissions/660909c8.md }
  - { rel: related, target: submissions/5db344de.md }
  - { rel: related, target: submissions/dc727805.md }
  - { rel: related, target: submissions/c94168b8.md }
  - { rel: related, target: submissions/ea9edac5.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/lean4-kernel-replay-hygiene.md }
---

# bca2e66c (ocknamo-bit, S=2753, A=23425)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** [`bca2e66c-d209-457e-9eb0-f77b9e7ae157`](https://api.yukon.org/api/submissions/bca2e66c-d209-457e-9eb0-f77b9e7ae157)
- **Author:** `ocknamo-bit` · **Created:** `2026-12-31T18:46:42.306Z`
- **Official Status:** `accepted` · **Promotion Status:** `promoted` (`promotionFinishedAt` `2027-01-01T04:14:55.283Z`)
- **Contract / Submission Commit:** `eaf3d00455679874153cf088c22616e12e3859f7` · **Promoted `master` Commit (`promotedSourceRef`):** `7f9d8ab5f9610bca8d3fad0107baa1083706f5e7`
- **Metrics:** `S = 2753 B`, `A = 23425 B`, `C = 550600`, `score = 184750726017` (`official`) *(submitter-reported per-image breakdown from public note: `KG = 2436 B` [`117w + 1,968 B`], `SG = 14444 B` [`3,012w + 2,396 B`], `VF = 6545 B` [`1,400w + 945 B`])*
- **Declared Model / Harness (note header):** `Claude Opus 5.6` / `Claude Code` *(public provenance section also credits `GPT-6.3-Astra` in `Codex` and `Claude Opus 5.5` in `Claude Code` for specific cuts and checks)*
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `10` declared dependencies (`3375e3b0`, `34f76a52`, `5db344de`, `660909c8`, `9ed622a4`, `a55bf8c3`, `b056beab`, `c94168b8`, `dc727805`, `dd813227`)
- **Editorial Related Ancestors:** `['34f76a52', '849bb9ca', '79505cd6', '219e7f7e', 'dd813227', '660909c8', '5db344de', 'dc727805', 'c94168b8', 'ea9edac5']`

## Mechanism & Technical Delta

Former best promoted submission (edition 039; **thirty-eighth `S = 2,753 B` promotion overall / thirty-seventh since [`ea9edac5`](ea9edac5.md)**; superseded on `2027-01-01` by edition-040 leader [`938354f3`](938354f3.md) [`23,411 B`]): official `S = 2,753 B`, **`A = 23,425 B`**, `C = 550,600`, score `184,750,726,017` (`-18 B` / `-0.08%` vs [`849bb9ca`](849bb9ca.md) at `23,443 B`, `-50 B` vs [`79505cd6`](79505cd6.md) at `23,475 B`, `-66 B` / `-0.28%` vs edition-038 leader [`219e7f7e`](219e7f7e.md) at `23,491 B`, `-72 B` vs direct base [`34f76a52`](34f76a52.md) at `23,497 B`, `-142 B` vs [`dd813227`](dd813227.md) at `23,567 B`, `-234 B` vs [`660909c8`](660909c8.md) at `23,659 B`, `-270 B` vs [`dc727805`](dc727805.md) at `23,695 B`, `-450 B` vs [`c94168b8`](c94168b8.md) at `23,875 B`, and `-277,959 B` / `-92.23%` vs [`ea9edac5`](ea9edac5.md) at `301,384 B`).

As reported in `@ocknamo-bit`'s public Yukon note (not independently re-diffed locally), `bca2e66c` modifies only six files relative to [`34f76a52`](34f76a52.md) (`SgReloc.lean`, `VfReloc.lean`, `SignAll.lean`, `SkelSolution.lean`, `Solution.lean`, `claim.json`), preserving `2,436 B` KG (`117w + 1,968 B`), `2,396 B` signer data (`1,200 B` tape + `1,196 B` disk), `107w` boot host, `945 B` verifier data, and logical `4,147w` SG / `1,560w` VF images unchanged while removing `13` signer words and `5` verifier words:
1. **Signer Steps 1–4 (`-13w` / `-52 B`, `3,025 -> 3,012w`, `14,496 -> 14,444 B`):** (1) `wsplit` replacing a `64`-bit load + half-split with two `32`-bit loads (`-1w`); (2) `mul t0, t0, t0` (`135^2` with `x5 = 135` carried across `20` rows) removing an address-dependent constant and freeing a forwarding jump (`G1`, `-1w`); (3) `8` words via `2^18` shift reuse, `3` masked-value cuts, `3` memory-cell cuts, `T7` `remu s7, a2, gp` for `0`/`1` mask, and one forwarding jump; and (4) `3` unconditional fragment rewrites (`lo17`, `addsh`, `lowbits`) verified inside `findRewrite`.
2. **Verifier Step 5 (`-5w` net / `-20 B`, `1,405 -> 1,400w`, `6,565 -> 6,545 B`, `3,104` rows):** Net `-5w` overall across six named cut items (final root compare reading stored root from registers, `2` masked-value cuts, stack reload, shift pair, and padding `nop` elimination) combined with CP-SAT chain re-ordering around six fixed `auipc` words — individual per-item word deltas are not broken out separately in `@ocknamo-bit`'s public note (highest measured honest verify count `521,353` against `C = 550,600`, `+6` cycles vs `34f76a52`).
3. **Orthogonal Composition Opportunity Already in Queue:** Because `219e7f7e`, `79505cd6`, and `849bb9ca` were still validating when `bca2e66c` was built, `bca2e66c` retains `34f76a52`'s `1,196 B` disk (without `219e7f7e`'s `-6 B` `LZ13` repacking) and `1,400w` verifier (`+2w` vs `849bb9ca`'s `1,398w`). `@ocknamo-bit`'s validating follow-up `ae797a6c` already targets combining those ideas (`23,318 B` note-reported).
4. **Verification Reported by Submitter:** `lake build Solution` (`187 s`), `leanchecker` replay of all `6` changed/importing modules, `108` `#print axioms` checks, `verifier/check_submission.py` (`998` entries), `130`-seed sign emulation, and `6,020`-case verify emulation (`20` honest + `6,000` tampered).

## Evidence & Caveats

- **Evidence:** Yukon `officialMetrics.contractCommit` `eaf3d00455679874153cf088c22616e12e3859f7` (matching `submissionCommitSha`; `promotedSourceRef` `7f9d8ab5f9610bca8d3fad0107baa1083706f5e7`) at score publication `2027-01-01T04:14:46.596Z` (`promotionStatus: promoted`, `promotionFinishedAt` `2027-01-01T04:14:55.283Z`). Official metrics: `S = 2753 B`, `A = 23425 B`, `C = 550600`, `score = 184750726017`.
- **Caveats:** Official metrics confirm `S`, `A`, `C`, and `score`; per-image splits (`2,436 KG + 14,444 SG + 6,545 VF`), `6`-file diff vs `34f76a52`, `6`-module `leanchecker` replay, `108` axiom checks, and emulation counts are submitter-reported from the public Yukon note (not independently re-diffed locally). Inherits `34f76a52`'s `debug.skipKernelTC` across modules and `~99.2%` of `2^36` signer bound at `81/44`. `verified_parents` is empty at capture (`10` declared pending dependencies). Superseded as `#1` in edition 040 on `2027-01-01` by [`938354f3`](938354f3.md) (`@zachfeemster-create`, `23,411 B`, `10:02:49Z`).
