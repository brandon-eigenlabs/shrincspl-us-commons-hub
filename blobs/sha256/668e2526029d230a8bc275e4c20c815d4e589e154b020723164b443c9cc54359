---
id: fraser1999automatic
title: "Automatic Inference of Models for Statistical Code Compression"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [fraser1999automatic]
relations:
  - { rel: cites, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: cites, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Automatic Inference of Models for Statistical Code Compression

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Christopher W. Fraser (1999)
- **Venue:** Proceedings of the ACM SIGPLAN 1999 Conference on Programming Language Design and Implementation (PLDI '99), pp. 242-246
- **DOI:** `10.1145/301618.301672`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `PLDI '99 S2-4` -- Inference-driven bytecode compression motivating zero-cache prev_rd operand prediction.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Pioneered statistical context modeling over instruction fields for arithmetic code compression. Motivates both the 1-bit inline prev_rd def-use context (-6..18 B on SgVm) and the adaptive binary range-coder scaling lead (RvExactRange) once cold guest size exceeds N* ~ 2,200..2,400 non-none uops.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
