---
id: ernst1997code
title: "Code Compression"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [ernst1997code]
relations:
  - { rel: cites, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: cites, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Code Compression

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Jens Ernst, William S. Evans, Christopher W. Fraser, Steven Lucco, Todd A. Proebsting (1997)
- **Venue:** Proceedings of the ACM SIGPLAN 1997 Conference on Programming Language Design and Implementation (PLDI '97), pp. 358-365
- **DOI:** `10.1145/258915.258947`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `PLDI '97 S3-4` -- BRISC executable compression via columnar split streams and MRU register caches (refuted net-positive check at N<=1.7k).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced BRISC interpretable bytecode and split-stream / register-cache code compression. On shrincspl-us KgVm/SgVm, columnar split-stream loses +384..+476 B (before decoder cost!) because 63..75% of skeleton matches already share identical or +-8-strided immediates; 2-entry MRU register caches lose +48.2..+108.6 B net, though the minimal 1-instruction prev_rd predictor (lbu -7(x8)) yields a small positive win (-2..18 B).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
