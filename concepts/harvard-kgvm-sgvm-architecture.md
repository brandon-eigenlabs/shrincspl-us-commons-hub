---
id: harvard-kgvm-sgvm-architecture
title: "Harvard KgVm, Hybrid SgVm, Boot Synthesizers & CodeTailEq Proof Lifting"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ernst1997code, massalin1987superoptimizer, demoura2021lean4]
submissions: [ea40090b, 8c57cd0c, 7725f64b, c5cea5eb, 05e0a812, d06f160d]
relations:
  - { rel: depends-on, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: bounds, target: negatives/cold-verify-vm-refuted.md }
---

# Harvard KgVm, Hybrid SgVm, Boot Synthesizers & CodeTailEq Proof Lifting

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Combines Harvard VM unpacking (`KgVm`, `SgVm`) with PR `#979` (`d06f160d`) black-box boot synthesizers: `S54BootNtt.lean` (`199w`, 64-bit Barrett coset-NTT), `S54BootDp.lean` (`65w`, 47-row sliding-window DP), and `S54BootLift.lean` (`CodeTailEq` post-`0x1000` proof lifting across `CodeAt`/`Lower.At` without touching `USearch.lean`/`SrAll.lean`), cutting `#974` `969,064 -> 159,068 B`.

## Anchored Citations & Submissions

- **Primary Citations:** [`ernst1997code`](../papers/ernst1997code.md), [`massalin1987superoptimizer`](../papers/massalin1987superoptimizer.md), [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`ea40090b`](../submissions/ea40090b.md), [`8c57cd0c`](../submissions/8c57cd0c.md), [`7725f64b`](../submissions/7725f64b.md), [`c5cea5eb`](../submissions/c5cea5eb.md), [`05e0a812`](../submissions/05e0a812.md), [`d06f160d`](../submissions/d06f160d.md)
