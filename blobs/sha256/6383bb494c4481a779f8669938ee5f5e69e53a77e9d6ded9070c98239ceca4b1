---
id: zhang2023revisiting
title: "Revisiting the Constant-Sum Winternitz One-Time Signature with Applications to SPHINCS+ and XMSS"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [zhang2023revisiting]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
---

# Revisiting the Constant-Sum Winternitz One-Time Signature with Applications to SPHINCS+ and XMSS

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Kaiyi Zhang, Hongrui Cui, Yu Yu (2023)
- **Venue:** IACR Cryptology ePrint Archive
- **EPRINT:** `2023/850`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `ePrint 2023/850 S4` -- Security & PIE unranking bounds for constant-sum WOTS variants.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Proved size-optimality of symmetric constant-sum WOTS for fixed chain count and verification cost, plus unranking mechanics. Deployed at S = 2,755 B (alternating symmetric layers (L=21, w=54, V=440) and (L=22, w=43, V=399)), and shows why inhomogeneous per-chain w_i within one layer yields < 0.5 bits.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
