---
id: lucco2000split
title: "Split-Stream Dictionary Program Compression"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [lucco2000split]
relations:
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Split-Stream Dictionary Program Compression

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Steven Lucco (2000)
- **Venue:** Proceedings of the ACM SIGPLAN 2000 Conference on Programming Language Design and Implementation (PLDI '00), pp. 27-34
- **DOI:** `10.1145/349299.349307`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `PLDI '00 S2-3` -- Split-stream dictionary compression (refuted by 63-75% biased-LZ skeleton imm reuse).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Proposed separating instruction skeletons (opcode + registers) from immediate operands for independent dictionary compression. Refuted on shrincspl-us: skeleton-only LZ + Huffman immediates loses +227 B (KgVm) / +289 B (SgVm) before decoder cost, and even a single-uop skeleton-copy hybrid loses +19.8..+26.3 B net.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
