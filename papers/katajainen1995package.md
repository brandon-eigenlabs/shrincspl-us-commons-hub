---
id: katajainen1995package
title: "A Fast and Space-Economical Algorithm for Length-Limited Coding"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [katajainen1995package]
relations:
  - { rel: cites, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: cites, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# A Fast and Space-Economical Algorithm for Length-Limited Coding

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Jyrki Katajainen, Alistair Moffat, Andrew Turpin (1995)
- **Venue:** Algorithms and Computation (ISAAC '95), LNCS vol. 1004, pp. 12-21
- **DOI:** `10.1007/BFb0015404`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `ISAAC '95 S2-3` -- Linear-space Package-Merge bounded-length Huffman (MAX_HLEN=8 in KgVm/SgVm).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Presented the boundary Package-Merge algorithm for space-efficient exact length-limited Huffman coding. Used alongside backward-DP minimum-bit LZ77 parsing in shrincspl-us VM stream re-encoders (saving -32 to -64 B with zero interpreter changes).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
