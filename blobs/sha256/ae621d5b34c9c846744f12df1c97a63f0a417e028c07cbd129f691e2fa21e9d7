---
id: moffat1998arithmetic
title: "Arithmetic Coding Revisited"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [moffat1998arithmetic]
relations:
  - { rel: cites, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: cites, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Arithmetic Coding Revisited

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Alistair Moffat, Radford M. Neal, Ian H. Witten (1998)
- **Venue:** ACM Transactions on Information Systems, vol. 16, no. 3, pp. 256-294
- **DOI:** `10.1145/290159.290162`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `ACM TOIS 1998 S3-4` -- Reduced-overhead bit-plus-follow / carryless range decoding.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Systematic analysis of low-precision shift-based probability updates and byte-oriented renormalization for compact integer arithmetic coders. Reflected in CtxRC-v5's 11-bit fixed-point bound = (range >> 11) * (delta + 1024) and range = 1 boot auto-renormalization eliminating 11 words of RC_INIT.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
