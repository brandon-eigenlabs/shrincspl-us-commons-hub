---
id: massalin1987superoptimizer
title: "Superoptimizer: A Look at the Smallest Program"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [massalin1987superoptimizer]
relations:
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: cites, target: concepts/rv64im-superoptimization-catalog.md }
---

# Superoptimizer: A Look at the Smallest Program

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Henry Massalin (1987)
- **Venue:** Proceedings of the Second International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS II), pp. 122-126
- **DOI:** `10.1145/36206.36194`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `ASPLOS II S2-3` -- Exhaustive/equivalence superoptimization paradigm over small fixed-width ISAs (RV64IM).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Pioneered systematic search for shortest branchless and fallthrough machine-code sequences. Applied directly to shrincspl-us RV64IM kernels and VM dispatch tables (e.g., vmKgCode 153w zero-operand ALU/store/branch fallthroughs, fetch-fault 0xffc exits, sign-bit slli 62; blt dispatch, and bit-window shift fusion).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
