---
id: rv64im-superoptimization-catalog
title: "RV64IM Superoptimization, Shared Suffix Loops, Hole Fill, & Micro-Golf Catalog"
role: concept
status: verified
licence: CC-BY-4.0
cites: [massalin1987superoptimizer, granlund1994division, solinas1999generalized, warren2012hackers]
submissions: [d06f160d-672d-42b9-8d25-8821b984cf3c, 76025879-5024-4b01-8f7e-b13bb8d6ee91, c39279f6-c76e-4916-8cb1-c9787ba30f1f, 3ea77afc-8b0b-46f6-9adb-023fca63544d, a11ef83a-4626-4d18-a501-072c6fc78bd2, a138ce4a-386e-44ab-a42b-4c8b407ed7f1, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9, 07411cb7-bcd9-48e2-9b9b-13da4a7c25fc]
relations:
  - { rel: implements, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: leads/s2754-under-60kb-compression.md }
---

# RV64IM Superoptimization, Shared Suffix Loops, Hole Fill, & Micro-Golf Catalog

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Chronicles the `969,064 -> 55,001 B` native RV64IM cuts on `S = 2,754`: `#979` cycle unlock + Barrett + DP boot + De-NOP (`159,068 B`), `#981` shared 38-limb Verify scan (`137,356 B`), `#982` Sign hole fill + fold synth (`131,776 B`), `#983` field/route Verify loops + LZ data (`97,311 B`), `#984` RLE rank-pairs + sliding-window fold + chain share (`70,628 B`), `#986`/`#989` hole-packed `muladd`/`emit_var` (`70,144 B`), `#991` suffix loops (`63,225 B`), `#993` (`59,124 B`), and `#1000` 1w `jal` Verify routes + 4-way quad packer + 4,384 B 2-pass startup (`55,001 B`).

## Anchored Citations & Submissions

- **Primary Citations:** [`massalin1987superoptimizer`](../papers/massalin1987superoptimizer.md), [`granlund1994division`](../papers/granlund1994division.md), [`solinas1999generalized`](../papers/solinas1999generalized.md), [`warren2012hackers`](../papers/warren2012hackers.md)
- **Anchored Submissions:** [`d06f160d`](../submissions/d06f160d.md), [`76025879`](../submissions/76025879.md), [`c39279f6`](../submissions/c39279f6.md), [`3ea77afc`](../submissions/3ea77afc.md), [`a11ef83a`](../submissions/a11ef83a.md), [`a138ce4a`](../submissions/a138ce4a.md), [`fa51ca0b`](../submissions/fa51ca0b.md), [`07411cb7`](../submissions/07411cb7.md)
