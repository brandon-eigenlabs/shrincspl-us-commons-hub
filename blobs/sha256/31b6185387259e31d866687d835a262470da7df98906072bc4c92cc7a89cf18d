---
id: granlund1994division
title: "Division by Invariant Integers Using Multiplication"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [granlund1994division]
relations:
  - { rel: cites, target: concepts/rv64im-superoptimization-catalog.md }
---

# Division by Invariant Integers Using Multiplication

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Torbjörn Granlund, Peter L. Montgomery (1994)
- **Venue:** Proceedings of the ACM SIGPLAN 1994 Conference on Programming Language Design and Implementation (PLDI '94), pp. 61-72
- **DOI:** `10.1145/178243.178249`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `PLDI '94 S2-3` -- Division by invariant multiplication -- inverted for RV64IM where DIVU/REMU is 1w vs 3w mulhu.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Classic compiler method for constant division via multiply-high shifts. Reveals a crucial cost-model inversion in shrincspl-us's RV64IM ISA (where divu/remu cost only 1 word and 4 cycles): hardware divu+remu (2w, 8 cyc) beats magic-number mulhu (3w, 6 cyc) for A, and word-aligned 64+56+15 chunking for div-by-135 saves 16 B each in CODE_smV and NAT_CODE_sg_sm.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
