---
id: cyclic-3chain-folding
title: "Staggered 3-Chain Cyclic WOTS Folding (RunFold / FoldOK)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [bos1992provably, perin2021wotscs]
submissions: [746a44d7, f48b7081, 6d5b009a]
relations:
  - { rel: depends-on, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: bounds, target: negatives/cold-run-fold-2pow36-overflow.md }
---

# Staggered 3-Chain Cyclic WOTS Folding (RunFold / FoldOK)

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

`FoldSpec.lean` folds `htL - 3` ordinary chain ends into three staggered absorbing chains (`RunFoldLow`/`RunFoldHigh`), ruling out 3-chain collisions via `BudCode.foldBad`. Keeping `run_fold` native (`81w`) avoids `-2.62 B` `< 2^36` cycle overflow at `M_FTS = 66M`.

## Anchored Citations & Submissions

- **Primary Citations:** [`bos1992provably`](../papers/bos1992provably.md), [`perin2021wotscs`](../papers/perin2021wotscs.md)
- **Anchored Submissions:** [`746a44d7`](../submissions/746a44d7.md), [`f48b7081`](../submissions/f48b7081.md), [`6d5b009a`](../submissions/6d5b009a.md)
