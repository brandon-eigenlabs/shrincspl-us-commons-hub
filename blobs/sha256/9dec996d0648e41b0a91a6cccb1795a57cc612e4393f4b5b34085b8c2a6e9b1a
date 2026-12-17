---
id: cohen2026layeredring
title: "Layered-Ring Hash Signatures"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [cohen2026layeredring]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: cites, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
---

# Layered-Ring Hash Signatures

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Bram Cohen (2026)
- **Venue:** GitHub repository (software specification and prototype)
- **URL:** `https://github.com/bramcohen/layered-ring-hash-signatures`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `Repository README & params` -- 2,561 B layered-ring construction -- exceeds shrincspl-us signing compression budget (~8x work).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Proposed a layered-ring few-time signature exploring 3,429 B standard and 2,561 B high-work parameterizations. Evaluated as non-competitive for shrincspl-us: the 2,561 B point requires ~8x signing cost exceeding BUDGET_SIGN = 3,744,996 at lambda = 16 and lacks a mechanized tight security proof.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
