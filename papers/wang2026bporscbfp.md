---
id: wang2026bporscbfp
title: "Shorter Few-Time Signatures from Hash Chains and Blockwise Forced Pruning"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [wang2026bporscbfp]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: cites, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
---

# Shorter Few-Time Signatures from Hash Chains and Blockwise Forced Pruning

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Lizheng Wang, Qi Liu, Hongrui Cui, Yuncong Hu, Yu Yu (2026)
- **Venue:** IACR Cryptology ePrint Archive
- **EPRINT:** `2026/2374`
- **Transfer Status in `shrincspl-us`:** `surpassed`
- **Pinned Locator:** `ePrint 2026/2374 S3-4` -- BPORS-C+BFP leaf hash chains with blockwise forced pruning.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced BPORS-C+BFP combining few-time leaf hash chains, constant-sum constraints, and blockwise forced pruning. Surpassed in shrincspl-us by the 15-round chained BGS DAG with non-uniform weighted codebooks (wt0, wt1, wtM, wt14) and shared octets.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `surpassed`.
