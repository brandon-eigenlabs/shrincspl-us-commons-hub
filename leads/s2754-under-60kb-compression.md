---
id: s2754-under-60kb-compression
title: "Sub-50 KB Native S = 2,754 B Frontier (59,124 B Master #993 -> 55,001 B #1000 -> <50 KB)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, lekatsas1999samc, demoura2021lean4]
submissions: [d06f160d, fa51ca0b, 07411cb7, 61aa268a, 23a1a9b5, d31e404c, 6a59bab0, 77a6697d, ee0d7198, 1faf5c68, dff842df, 036d2e8c, 7080b0b2, 14d5b6b5, fa431878]
relations:
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Sub-50 KB Native S = 2,754 B Frontier (59,124 B Master #993 -> 55,001 B #1000 -> <50 KB)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Our #979 (159,068 B) seeded the <60 KB native descent realized in #993 (59,124 B) and validating #1000 (55,001 B). Remaining native cuts (remaining 47 Sign + 21 packer nop holes, Verify suffix/digit sharing, and algorithmic RankCwGen without storing 4,048 B Verify tables) target < 50,000 B prior to full RvVm deployment.

## Test Protocol & Proof Obligation

- **Test:** Compose #998/#1000 7,381 B KG + #993/#1000 Sign/Verify improvements with algorithmic rank-table gen (#996 RankCwGen), check C <= 550,800 and clean comparator.
- **Obligation:** Maintain C <= 550,800 verify cycles, debug.skipKernelTC false, and comparator PASS.

## Stop Criteria

Retire once RvVm VM compression pushes S = 2,754 B cleanly below 40,000 B.

## Edition 006 Update

Edition 006 update: the < 60 KB target is met on master (#998 55,713 B, #1000 55,001 B, #1002 52,486 B, #1006 51,428 B) and the < 50 KB target is claimed by open #1008 (47,925 B) and #1009 (48,794 B), both built on #1006 and pending CI. #996 RankCwGen is ported to Sign and Verify (#1002, #1008). Verify cycles are now the binding constraint; #1010's claimed Vdp.quadCode cut (~23k cycles) would relieve it but failed CI.

## Edition 007 Update

Edition 007 update: the < 50 KB target is met on master (#1008 47,925 B, #1014 47,917 B, #1016 47,089 B), and open claims reach 45,665 B (#1022, ours). Remaining native leads, from emulator coverage of the #1008 images (later layouts not re-measured): (1) about 140 never-executed signer words remain after #1022 (an 83-word block at 0x1afc, 17 words at 0x20b0 and smaller holes); packer helpers (~64 words) could move into them like the rank loop did (~-250 B estimated). (2) The keygen top-tree batch fallback (Select.code 200 words + a 560-word tail, about 2.9 KB) and its signer copy (about 2.8 KB) are taken only on lazy-search exhaustion or twins (0 of 3,000 emulated keygens) but are required by the current search spec: aborting there costs ~2^-107, above the 2^-128 completeness budget. Removing them needs a lazy-only/index-based tree-3 search spec plus a new failure bound of about 2^-128 (large proof job). (3) Up to ~36 likely-dead Verify words (low confidence; needs a relink). (4) #1013's in-place keygen book (-41 B vs the 7,381 B keygen) is not yet ported to the #1008 line. The 1,000-file harness limit (999 used) forces new proofs into existing modules.
