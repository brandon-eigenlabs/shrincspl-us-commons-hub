---
id: kudinov2025shrincs
title: "Hash-Based Signature Schemes for Bitcoin"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [kudinov2025shrincs]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# Hash-Based Signature Schemes for Bitcoin

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Mikhail Kudinov, Jonas Nick (2025)
- **Venue:** IACR Cryptology ePrint Archive
- **EPRINT:** `2025/2203`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `ePrint 2025/2203` -- SHRINCS hybrid stateful-stateless scheme (stateful counter disallowed by shrincspl-us contract).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced SHRINCS (hybrid stateful unbalanced XMSS fast path with stateless SPHINCS+ fallback under one 32-byte public key, ~324 B stateful signatures) inspiring the benchmark's name. Its stateful fast path is ineligible under shrincspl-us's strictly stateless sign(sk, msg) contract.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
