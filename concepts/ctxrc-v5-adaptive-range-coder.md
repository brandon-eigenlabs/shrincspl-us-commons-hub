---
id: ctxrc-v5-adaptive-range-coder
title: "CtxRC-v5 Adaptive Context Range Coding Above N* ≈ 2,200 Uops"
role: concept
status: verified
licence: CC-BY-4.0
cites: [lekatsas1999samc, pavlov1999lzma, christensen2013shrinkler, moffat1998arithmetic]
submissions: [d333153e-6f85-4b57-9601-e8b823f8a74d, 96230b51-e969-4ab6-9348-de56b9ba9522, d06f160d-672d-42b9-8d25-8821b984cf3c, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9]
relations:
  - { rel: extends, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: motivates, target: leads/s2754-under-30kb-rvvm-compression.md }
---

# CtxRC-v5 Adaptive Context Range Coding Above N* ≈ 2,200 Uops

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

For guests above `N* ≈ 2,200-2,400` uops, `CtxRC-v5` (`11`-bit `shift=4` EMA, depth-12 `PTree` proofs in `SgOptRcBoot.lean`) provides steep marginal compression (`1.36 B/uop`) for `S = 2,754`'s `~6,839`-instruction Signer.

## Anchored Citations & Submissions

- **Primary Citations:** [`lekatsas1999samc`](../papers/lekatsas1999samc.md), [`pavlov1999lzma`](../papers/pavlov1999lzma.md), [`christensen2013shrinkler`](../papers/christensen2013shrinkler.md), [`moffat1998arithmetic`](../papers/moffat1998arithmetic.md)
- **Anchored Submissions:** [`d333153e`](../submissions/d333153e.md), [`96230b51`](../submissions/96230b51.md), [`d06f160d`](../submissions/d06f160d.md), [`fa51ca0b`](../submissions/fa51ca0b.md)
