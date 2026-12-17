---
id: s2754-under-60kb-compression
title: "Sub-50 KB Native S = 2,754 B Frontier (59,124 B Master #993 -> 55,001 B #1000 -> <50 KB)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, lekatsas1999samc, demoura2021lean4]
submissions: [d06f160d, fa51ca0b, 07411cb7]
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
