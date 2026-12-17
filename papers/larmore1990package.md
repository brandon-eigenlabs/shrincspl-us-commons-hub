---
id: larmore1990package
title: "A Fast Algorithm for Optimal Length-Limited Huffman Codes"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [larmore1990package]
relations:
  - { rel: cites, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: cites, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# A Fast Algorithm for Optimal Length-Limited Huffman Codes

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Lawrence L. Larmore, Daniel S. Hirschberg (1990)
- **Venue:** Journal of the ACM, vol. 37, no. 3, pp. 464-473
- **DOI:** `10.1145/79147.79150`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `JACM 1990 S2-3` -- Length-limited Huffman Package-Merge O(nL) algorithm.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced the Package-Merge reduction for constructing optimal prefix-free codes with bounded maximum codeword length L_max. Deployed in KgVm and SgVm encoders (e.g., 334b4b6a, 8fa8046e, 65c7390a, 01a597fe) to fit canonical Huffman tables within MAX_HLEN = 8..9 bits.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
