---
id: zambonin2026iwoca
title: "Cryptographic Applications of Combinatorial Ranking for Integer Compositions"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [zambonin2026iwoca]
relations:
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
  - { rel: cites, target: concepts/rv64im-superoptimization-catalog.md }
---

# Cryptographic Applications of Combinatorial Ranking for Integer Compositions

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Gustavo Zambonin, Larissa Gremelmaier Rosa, Ricardo Custódio, Daniel Panario (2026)
- **Venue:** Combinatorial Algorithms - IWOCA 2026, LNCS, pp. 515-530
- **DOI:** `10.1007/978-3-032-27732-9_36`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `IWOCA 2026` -- Iterated-halving WOTS-CS decomposition H(k) -- refuted for RV64IM A vs 1-level balanced split.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Analyzed balanced decomposition and iterated-halving sets H(k) for ranking/unranking bounded integer compositions. One-level balanced split (htLeft = 11, htRight in {10, 11}) with a 64-bit sliding-window DP is deployed in shrincspl-us (WotsDp); deeper recursive H(k) hurts RV64IM A because rows are built dynamically in RAM, whereas de-unrolling CODE_build_dp0_only 4x -> 1x saves 60 B/image (120 B total once verify cycles are freed).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
