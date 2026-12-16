---
id: rv64im-superoptimization-catalog
title: "RV64IM Superoptimization, De-NOP, Cycle Unlock, & Micro-Golf Catalog"
role: concept
status: verified
licence: CC-BY-4.0
cites: [massalin1987superoptimizer, granlund1994division, solinas1999generalized, warren2012hackers]
submissions: [cdb2e9f8, c5cea5eb, cb7fce3f, d06f160d]
relations:
  - { rel: implements, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: leads/s2754-under-60kb-compression.md }
---

# RV64IM Superoptimization, De-NOP, Cycle Unlock, & Micro-Golf Catalog

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Catalogs bit-exact RV64IM cuts: **`#979` (`159,068 B` on `S=2,754`)** tightening stale `S2795` cycle bounds (`HtVer.CoveredSpec` `+71,182`, `FtsVerRound` `+27,832`, `WotsDpUnrank` `+8,610`, `SmMerge` `+3,360`, `FtsVer` `+4,847` -> `VF_OWN` `251,187 -> 135,356`) to fit `65w` DP synth inside `546,721 <= 550,800` (`rv_emu` `[502,507, 505,745]`) + zero-cycle `Blocks.tail`/`gap` `De-NOP` (`52,174` `0x13` words, `-208,696 B`); `#976` complemented DP (`378,568 B`); `#975` `4,585 B` `Rodec` verifier.

## Anchored Citations & Submissions

- **Primary Citations:** [`massalin1987superoptimizer`](../papers/massalin1987superoptimizer.md), [`granlund1994division`](../papers/granlund1994division.md), [`solinas1999generalized`](../papers/solinas1999generalized.md), [`warren2012hackers`](../papers/warren2012hackers.md)
- **Anchored Submissions:** [`cdb2e9f8`](../submissions/cdb2e9f8.md), [`c5cea5eb`](../submissions/c5cea5eb.md), [`cb7fce3f`](../submissions/cb7fce3f.md), [`d06f160d`](../submissions/d06f160d.md)
