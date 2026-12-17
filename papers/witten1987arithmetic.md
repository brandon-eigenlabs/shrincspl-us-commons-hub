---
id: witten1987arithmetic
title: "Arithmetic Coding for Data Compression"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [witten1987arithmetic]
relations:
  - { rel: cites, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: cites, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Arithmetic Coding for Data Compression

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Ian H. Witten, Radford M. Neal, John G. Cleary (1987)
- **Venue:** Communications of the ACM, vol. 30, no. 6, pp. 520-540
- **DOI:** `10.1145/214762.214771`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `CACM 1987 S2-4` -- Finite-precision integer interval arithmetic coding.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Classic finite-precision integer arithmetic/range coding formulation establishing exact interval scaling and carry-free renormalization invariants. Directly underpins both the bit-exact Python/Lean RcDec twin specification and finite-interval termination proofs in SgOptRcBoot.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
