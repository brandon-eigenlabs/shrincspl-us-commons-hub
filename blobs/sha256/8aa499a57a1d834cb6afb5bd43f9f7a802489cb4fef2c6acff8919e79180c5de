---
id: schalkwijk1972algorithm
title: "An Algorithm for Source Coding"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [schalkwijk1972algorithm]
relations:
  - { rel: cites, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: cites, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
---

# An Algorithm for Source Coding

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** J. Pieter M. Schalkwijk (1972)
- **Venue:** IEEE Transactions on Information Theory, vol. 18, no. 3, pp. 395-399
- **DOI:** `10.1109/TIT.1972.1054832`
- **Transfer Status in `shrincspl-us`:** `foundational`
- **Pinned Locator:** `Section II-III, Theorem 1` -- Binomial-recurrence source coding (overtaken by 64-bit sliding-window DP at k=11..22).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced explicit binomial-recurrence ranking and unranking for fixed-weight binary sequences; foundational precursor to bounded-composition unranking used in WOTS+C and CodeW, though pure binomial formulas overflow 64-bit arithmetic for shrincspl-us parameters (k = 11..22, s = 440).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `foundational`.
