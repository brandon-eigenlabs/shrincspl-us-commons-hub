---
id: ren2026sphincspe
title: "Prepared Episodes for Short Online Hash Based Signatures"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [ren2026sphincspe]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
---

# Prepared Episodes for Short Online Hash Based Signatures

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Chongxu Ren, Kaiyi Zhang, Haorui Cui, Hongbo Yu (2026)
- **Venue:** IACR Cryptology ePrint Archive
- **EPRINT:** `2026/1708`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `ePrint 2026/1708` -- SPHINCS-PE stateful/hybrid signature model (ineligible under stateless contract).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced SPHINCS-PE splitting the hypertree at an episode boundary with precomputed/cached upper trees to shorten online signatures. Inapplicable to shrincspl-us because verification must be self-contained and stateless from pk and sig alone.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
