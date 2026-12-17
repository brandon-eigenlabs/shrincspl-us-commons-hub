---
id: harvard-kgvm-sgvm-architecture
title: "Harvard KgVm, Hybrid SgVm, Boot Synthesizers & Native vs. RvVm Gap"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ernst1997code, massalin1987superoptimizer, demoura2021lean4]
submissions: [8c57cd0c, d06f160d, c39279f6, 3ea77afc, fa51ca0b, 07411cb7]
relations:
  - { rel: depends-on, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: motivates, target: leads/s2754-under-30kb-rvvm-compression.md }
---

# Harvard KgVm, Hybrid SgVm, Boot Synthesizers & Native vs. RvVm Gap

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Our promoted `#979` (`159,068 B`) + `#981..#993` replaced stored `.data` (`322 KB -> 9.49 KB`) with boot generators (`NttGen`, `DP`, `FoldGen`, LZ/RLE) and Verify/Sign loops (`59,124 B` master `#993`, `55,001 B` `#1000`). Yet `S = 2,754` STILL executes `~45-50 KB` of uncompressed native RV64IM ROM (`12,409w` in `#993`) — deploying `RvVm` bytecode interpretation targets `A < 30,000 B`.

## Anchored Citations & Submissions

- **Primary Citations:** [`ernst1997code`](../papers/ernst1997code.md), [`massalin1987superoptimizer`](../papers/massalin1987superoptimizer.md), [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`8c57cd0c`](../submissions/8c57cd0c.md), [`d06f160d`](../submissions/d06f160d.md), [`c39279f6`](../submissions/c39279f6.md), [`3ea77afc`](../submissions/3ea77afc.md), [`fa51ca0b`](../submissions/fa51ca0b.md), [`07411cb7`](../submissions/07411cb7.md)
