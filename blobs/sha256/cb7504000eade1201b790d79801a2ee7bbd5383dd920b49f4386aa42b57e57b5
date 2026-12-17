---
id: proebsting1995superoperators
title: "Optimizing an ANSI C Interpreter with Superoperators"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [proebsting1995superoperators]
relations:
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Optimizing an ANSI C Interpreter with Superoperators

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Todd A. Proebsting (1995)
- **Venue:** Proceedings of the 22nd ACM SIGPLAN-SIGACT Symposium on Principles of Programming Languages (POPL '95), pp. 322-332
- **DOI:** `10.1145/199448.199526`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `POPL '95 S2-4` -- Bytecode superoperators (refuted on KgVm/SgVm by 1-to-1 guest PC simulation invariant).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced VM superoperators fusing frequent instruction sequences. Benchmarked and refuted on shrincspl-us KgVm/SgVm: interpreter-level superoperators break 1-to-1 guest PC correspondence in SafeSimRun proofs, while unpacker-level def-use 2-uop macros (LUI+ADDI, SLLI+ADD, LD+SD) dilute tTag Huffman probabilities and lose +21.6..+36.5 B net after +56 B unpacker cost.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
