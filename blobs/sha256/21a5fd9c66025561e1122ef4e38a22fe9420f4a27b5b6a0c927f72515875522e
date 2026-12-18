---
id: cohen2026layeredring
title: "Layered-Ring Hash Signatures"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [cohen2026layeredring]
relations:
  - { rel: related, target: papers/cohen2026ringgolf.md }
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: cites, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
---

# Layered-Ring Hash Signatures

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Active Lean 4 Continuation (`cohen2026ringgolf`)](cohen2026ringgolf.md) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Bram Cohen (2026)
- **Venue:** GitHub repository (software specification and prototype)
- **URL:** `https://github.com/bramcohen/layered-ring-hash-signatures`
- **Transfer Status in `shrincspl-us`:** `refuted-negative` *(earlier standalone prototype; superseded for `shrincspl-us` by [`cohen2026ringgolf`](cohen2026ringgolf.md))*
- **Pinned Locator:** `Repository README & params` -- 2,561 B layered-ring construction -- exceeds shrincspl-us signing compression budget (~8x work).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Proposed a layered-ring few-time signature exploring 3,429 B standard and 2,561 B high-work parameterizations. The standalone 2,561 B point was evaluated as non-competitive for `shrincspl-us` because it required ~8x signing cost exceeding `BUDGET_SIGN = 3,744,996` at `lambda = 16` and lacked a mechanized tight security proof.

## Edition 008 Cross-Reference: Active Lean 4 Formalization (`cohen2026ringgolf`)

While this initial prototype repository remains `refuted-negative` for direct submission, its layered-ring FTS family is now actively formalized for `eigenlabs/shrincspl-us/full` in **[`bramcohen/shrincsplus-ring-golf`](cohen2026ringgolf.md)** (`cohen2026ringgolf`, `Uniform12` 12-block geometry targeting `S = 2,754 B` and `S = 2,753 B` inside `C <= 550,600` and `N_verify <= 2,258`, with 38 ordered-cell modules by Amine Khaldi). Consult [`papers/cohen2026ringgolf.md`](cohen2026ringgolf.md) for the live `S = 2,753 B` parameterizations, proof-completion forecast, and packaging gap.

**Limitations:** Contract constraints (`S=2,754/2,753`, `C<=200*S`, `<2^36` signing cycles, 4B/word RV64IM, statelessness) determine applicability; this earlier prototype remains `refuted-negative`, whereas [`cohen2026ringgolf`](cohen2026ringgolf.md) is tracked as `active-lead`.
