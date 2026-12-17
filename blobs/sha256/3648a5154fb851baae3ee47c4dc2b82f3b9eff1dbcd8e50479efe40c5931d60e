---
id: cover1973enumerative
title: "Enumerative Source Encoding"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [cover1973enumerative]
relations:
  - { rel: cites, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: cites, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
---

# Enumerative Source Encoding

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Thomas M. Cover (1973)
- **Venue:** IEEE Transactions on Information Theory, vol. 19, no. 1, pp. 73-77
- **DOI:** `10.1109/TIT.1973.1054929`
- **Transfer Status in `shrincspl-us`:** `foundational`
- **Pinned Locator:** `Section II, Algorithm 1` -- Enumerative lexicographic ranking/unranking for constrained digit compositions (CODE_unrank_wots, CODE_unrank_cw).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Generalized lexicographic enumerative ranking/unranking to arbitrary constrained sequence sets via recursive prefix counts. Directly underpins both the constant-sum WOTS unranking (WotsDp) and inhomogeneous bounded-composition codeword unranking (SmallCw / CODE_unrank_cw) in shrincspl-us.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `foundational`.
