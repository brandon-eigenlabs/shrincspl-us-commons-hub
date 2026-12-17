---
id: bos1992provably
title: "Provably Unforgeable Signatures"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [bos1992provably]
relations:
  - { rel: cites, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: cites, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
---

# Provably Unforgeable Signatures

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Jurjen N. E. Bos, David Chaum (1992)
- **Venue:** Advances in Cryptology - CRYPTO '92, LNCS vol. 740, pp. 1-14
- **DOI:** `10.1007/3-540-48071-4_1`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `Section 2-3` -- Constant-weight / constant-sum antichain encoding eliminating explicit checksum digits (WOTS+C, CodeW).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Pioneered constant-weight / constant-sum antichain encodings that eliminate checksum chains in one-time signatures. Deployed throughout the S = 2,755 frontier in both hypertree WOTS+C (fixed sums htV = 440/399 across alternating layers) and the BGS CodeW weighted words (fixed sums 8, 9, 9, 19).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
