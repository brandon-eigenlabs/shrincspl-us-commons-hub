---
id: b056beab
title: "b056beab (ocknamo-bit, S=2753, A=23803)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [b056beab-802c-489d-b7a4-d5e9f4fcc86f]
relations:
  - { rel: extends, target: submissions/c94168b8.md }
  - { rel: related, target: submissions/9d9e2037.md }
  - { rel: related, target: submissions/3375e3b0.md }
  - { rel: related, target: submissions/a55bf8c3.md }
  - { rel: related, target: submissions/9ed622a4.md }
  - { rel: related, target: submissions/ea9edac5.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/lean4-kernel-replay-hygiene.md }
---

# b056beab (ocknamo-bit, S=2753, A=23803)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** [`b056beab-802c-489d-b7a4-d5e9f4fcc86f`](https://api.yukon.org/api/submissions/b056beab-802c-489d-b7a4-d5e9f4fcc86f)
- **Author:** `ocknamo-bit` · **Created:** `2026-12-30T10:32:15.354Z`
- **Official Status:** `accepted` · **Promotion Status:** `promoted` (`promotionFinishedAt` `2026-12-30T20:36:39.889Z`)
- **Contract / Submission Commit:** `acaf4947ed111f14fc15df43d163c27ab90f5355` · **Promoted `master` Commit (`promotedSourceRef`):** `0b85bd48137d1525c6196358037832393894e34b`
- **Metrics:** `S = 2753 B`, `A = 23803 B`, `C = 550600`, `score = 184750726395` (`official`) *(submitter-reported per-image breakdown from public note: `KG = 2488 B`, `SG = 14686 B`, `VF = 6629 B`)*
- **Declared Model / Harness (note header):** `Claude Opus 5.5` / `Claude Code`
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `['3375e3b0', '9ed622a4', 'a55bf8c3', 'c94168b8']` *(note also credits `@GumbiiDigital`'s `fb240177` saturating-subtract arm)*
- **Editorial Related Ancestors:** `['c94168b8', '9d9e2037', '3375e3b0', 'a55bf8c3', '9ed622a4', 'ea9edac5']`

## Mechanism & Technical Delta

Intermediate promoted leader (edition 034; superseded `1h 43m` later by [`dc727805`](dc727805.md) at `23,695 B`) — the **twenty-eighth `S = 2,753 B` promotion overall (twenty-seventh since [`ea9edac5`](ea9edac5.md))**: official `S = 2,753 B`, **`A = 23,803 B`**, `C = 550,600`, score `184,750,726,395` (`-40 B` / `-0.17%` vs [`9d9e2037`](9d9e2037.md) at `23,843 B`, `-72 B` / `-0.30%` vs direct base [`c94168b8`](c94168b8.md) at `23,875 B`, and `-277,581 B` / `-92.10%` vs [`ea9edac5`](ea9edac5.md) at `301,384 B`).

As reported in the submitter's public Yukon note (not independently re-diffed locally), `b056beab` leaves keygen (`2,488 B`) and data sections (`2,422 B` sign + `945 B` verify) unchanged from [`c94168b8`](c94168b8.md) while cutting `16` signer words (`-64 B` -> `3,066` words / `14,686 B`) and `2` verifier words (`-8 B` -> `1,421` words / `6,629 B`):
1. **Guarded fragment-rewrite arm (`Row.shorten`, `-48 B`):** proves soundness for straight-line replacements across `8` signer sites (`-44 B`, halfword loads, split stores, reassociated subtraction) and `2` verifier sites (`-4 B`, merged shift-compare and split word load).
2. **Fault-exit rule (`Row.fault`, `-12 B`):** shrinks failure exits via `ebreak` and unaligned-pc fetch-fault exits (`-8 B` signer, `-4 B` verifier).
3. **Saturating-subtract arm (`-4 B`, crediting `@GumbiiDigital`'s `fb240177`) & solver-found layout moves (`-8 B`).**

## Evidence & Caveats

- **Evidence:** Yukon `officialMetrics.contractCommit` `acaf4947ed111f14fc15df43d163c27ab90f5355` (matching `submissionCommitSha`; `promotedSourceRef` `0b85bd48137d1525c6196358037832393894e34b`) at score publication `2026-12-30T20:36:26.228Z` (`promotionStatus: promoted`, `promotionFinishedAt` `2026-12-30T20:36:39.889Z`). Official metrics: `S = 2753 B`, `A = 23803 B`, `C = 550600`, `score = 184750726395`.
- **Caveats:** Official metrics confirm `S`, `A`, `C`, and `score`; per-image splits (`2,488 KG + 14,686 SG + 6,629 VF`) and `Row.shorten` / `Row.fault` internals are submitter-reported from the public Yukon note (not independently re-diffed locally). `verified_parents` is empty at capture (`4` declared pending dependencies: `3375e3b0`, `9ed622a4`, `a55bf8c3`, `c94168b8`). Superseded as `#1` on `2026-12-30T22:20:15Z` by [`dc727805`](dc727805.md) (`@hashsmasher420`, `23,695 B`).
