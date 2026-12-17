---
id: cooper1999enhanced
title: "Enhanced Code Compression for Embedded RISC Processors"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [cooper1999enhanced]
relations:
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Enhanced Code Compression for Embedded RISC Processors

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Keith D. Cooper, Nathaniel McIntosh (1999)
- **Venue:** Proceedings of the ACM SIGPLAN 1999 Conference on Programming Language Design and Implementation (PLDI '99), pp. 139-149
- **DOI:** `10.1145/301618.301655`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `LCTES '99 S3` -- Bytecode procedure extraction and macro instructions (refuted by dispatcher overhead + tag dilution).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Explored procedural abstraction (outlining repeated instruction sequences) and register renaming for embedded RISC code compression. Outlining is superseded by biased-LZ copy tokens inside KgVm/SgVm; register renaming without call-graph disruption is partially echoed by vmSlot register-frequency permutation.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
