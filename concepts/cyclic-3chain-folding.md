---
id: cyclic-3chain-folding
title: "Staggered 3-Chain Cyclic WOTS Folding & Three-Tier Coset-NTT Leaf Fold"
role: concept
status: verified
licence: CC-BY-4.0
cites: [bos1992provably, perin2021wotscs, solinas1999generalized]
submissions: [746a44d7, f48b7081, 1b4e4930, d06f160d]
relations:
  - { rel: depends-on, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: bounds, target: negatives/cold-run-fold-2pow36-overflow.md }
---

# Staggered 3-Chain Cyclic WOTS Folding & Three-Tier Coset-NTT Leaf Fold

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

`FoldSpec.lean` folds `htL - 3` ordinary chain ends into three staggered absorbing chains (`RunFoldLow`/`RunFoldHigh`), while promoted `#974` (`1b4e4930`) + `#979` (`d06f160d`) deploy a 3-tier coset-NTT leaf fold over `M = 135*2^121 - 2^21 + 1` synthesized at boot via `NTT_RECIP = 0xf2b9d6480f2b9d64`.

## Anchored Citations & Submissions

- **Primary Citations:** [`bos1992provably`](../papers/bos1992provably.md), [`perin2021wotscs`](../papers/perin2021wotscs.md), [`solinas1999generalized`](../papers/solinas1999generalized.md)
- **Anchored Submissions:** [`746a44d7`](../submissions/746a44d7.md), [`f48b7081`](../submissions/f48b7081.md), [`1b4e4930`](../submissions/1b4e4930.md), [`d06f160d`](../submissions/d06f160d.md)
