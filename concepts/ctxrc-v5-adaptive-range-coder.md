---
id: ctxrc-v5-adaptive-range-coder
title: "CtxRC-v5 Adaptive Context Range Coding Above N* ≈ 2,200 Uops"
role: concept
status: verified
licence: CC-BY-4.0
cites: [lekatsas1999samc, pavlov1999lzma, christensen2013shrinkler, moffat1998arithmetic]
submissions: [d333153e, 96230b51]
relations:
  - { rel: extends, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: motivates, target: leads/ctxrc-v5-compacted-signer.md }
---

# CtxRC-v5 Adaptive Context Range Coding Above N* ≈ 2,200 Uops

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

For guests above `N* ≈ 2,200-2,400` uops (`HEAD` `4,238` signer slots), `CtxRC-v5` (`11`-bit `shift=4` EMA, zero-init signed `delta`, `range=1` boot auto-renorm eliminating `44 B`, depth-12 `PTree` proofs in `SgOptRcBoot.lean`) reaches `11,609 B` clean (`Config A-RC-Clean v2`) and `10,597 B` (`Config B`, `-740+ B` vs `Huff9`).

## Anchored Citations & Submissions

- **Primary Citations:** [`lekatsas1999samc`](../papers/lekatsas1999samc.md), [`pavlov1999lzma`](../papers/pavlov1999lzma.md), [`christensen2013shrinkler`](../papers/christensen2013shrinkler.md), [`moffat1998arithmetic`](../papers/moffat1998arithmetic.md)
- **Anchored Submissions:** [`d333153e`](../submissions/d333153e.md), [`96230b51`](../submissions/96230b51.md)
