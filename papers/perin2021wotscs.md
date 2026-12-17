---
id: perin2021wotscs
title: "Improved Constant-Sum Encodings for Hash-Based Signatures"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [perin2021wotscs]
relations:
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: cites, target: concepts/rv64im-superoptimization-catalog.md }
---

# Improved Constant-Sum Encodings for Hash-Based Signatures

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Lucas Pandolfo Perin, Gustavo Zambonin, Ricardo Custódio, Lucia Moura, Daniel Panario (2021)
- **Venue:** Journal of Cryptographic Engineering, vol. 11, no. 4, pp. 329-351
- **DOI:** `10.1007/s13389-021-00264-9`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `Section 3-4` -- Constant-sum WOTS-CS encoding avoiding checksum chains.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced Wots-cs deterministic constant-sum bounded-composition unranking. Deployed in shrincspl-us via S2795/Wots.lean and Match/Machine/WotsDp*.lean using runtime sliding-window dynamic programming; their inclusion-exclusion (PIE) constant-space alternative was evaluated and refuted for RV64IM A due to 128-bit binomial overflow (>250 B/image, >150k verify cycles).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
