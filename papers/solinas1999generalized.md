---
id: solinas1999generalized
title: "Generalized Mersenne Numbers"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [solinas1999generalized]
relations:
  - { rel: cites, target: concepts/rv64im-superoptimization-catalog.md }
---

# Generalized Mersenne Numbers

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Jerome A. Solinas (1999)
- **Venue:** Technical Report CORR 99-39, Centre for Applied Cryptographic Research, University of Waterloo (CORR:99-39)
- **Reference:** `Technical Report CORR 99-39, Centre for Applied Cryptographic Research, University of Waterloo (CORR:99-39)`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `CORR 99-39 S2-3` -- Pseudo-Mersenne Solinas modular reductions (P_F = 135*2^121 - 7, 2^128 - 159, 2^128 - 1).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Formulated fast modular reduction for pseudo- and generalized-Mersenne moduli. Directly governs three core shrincspl-us RV64IM reductions: non-speculative reduction mod P_F = 135*2^121 - 7 (-48 B joint 44w mulmod + 13w/15w stackless poly_at, preserving t4/t6 across calls in B3/B4), speculative +159 carry-flag reduction mod 2^128 - 159 (-20 B in CODE_SG_seed_d), and fused end-around carry mod 2^128 - 1 = 5*PK_MOD (-8 B in CODE_pk_chainV).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
