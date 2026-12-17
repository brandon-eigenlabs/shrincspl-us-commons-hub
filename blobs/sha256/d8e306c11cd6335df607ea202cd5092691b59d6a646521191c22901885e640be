---
id: larsson2000repair
title: "Off-Line Dictionary-Based Compression"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [larsson2000repair]
relations:
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Off-Line Dictionary-Based Compression

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** N. Jesper Larsson, Alistair Moffat (2000)
- **Venue:** Proceedings of the IEEE, vol. 88, no. 11, pp. 1722-1732
- **DOI:** `10.1109/5.892708`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `Proc. IEEE 2000 S2` -- Re-Pair recursive grammar compression (refuted on N<=1.7k uops by +35..46 B decoder cost).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced Re-Pair recursive digram grammar compression. Benchmarked and refuted on shrincspl-us KgVm/SgVm: recursive Re-Pair saves only -10.1 B (KgVm) / -20.5 B (SgVm) on stream+tables while costing +56 B (+14 RV64IM words) for grammar-stack expansion, yielding +35.5..+45.9 B net loss.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
