---
id: koelbl2022note
title: "A Note on SPHINCS+ Parameter Sets"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [koelbl2022note]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# A Note on SPHINCS+ Parameter Sets

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Stefan Kölbl, Jade Philipoom (2022)
- **Venue:** IACR Cryptology ePrint Archive
- **EPRINT:** `2022/1725`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `ePrint 2022/1725` -- Practical signing-time vs. signature-size parameter tradeoffs.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Analyzed tighter hypertree heights and FTS tradeoffs for bounded signature lifetimes (2^20..2^40 instead of 2^64). Directly utilized in shrincspl-us under its fixed LIFETIME = 2^40 contract via 4-layer unbalanced hypertrees.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
