---
id: fluhrer2024smaller
title: "Smaller SPHINCS+"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [fluhrer2024smaller]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# Smaller SPHINCS+

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Scott Fluhrer, Quynh Dang (2024)
- **Venue:** IACR Cryptology ePrint Archive
- **EPRINT:** `2024/018`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `ePrint 2024/018 S2-3` -- Grinded tree/WOTS compression strategies.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Demonstrated systematic signature-size reductions for limited-quota stateless hash-based signatures (2^30..2^40 signatures) by co-optimizing hypertree depth and FTS parameters. Reflected in shrincspl-us's progression from 5-layer uniform trees to 4-layer unbalanced hypertrees.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
