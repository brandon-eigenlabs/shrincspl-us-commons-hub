---
id: saukas2021zx0
title: "ZX0: Optimal Data Compressor with Interlaced Elias Gamma Coding"
role: paper-note
status: refuted-negative
licence: CC-BY-4.0
cites: [saukas2021zx0]
relations:
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# ZX0: Optimal Data Compressor with Interlaced Elias Gamma Coding

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Einar Saukas (2021)
- **Venue:** GitHub repository (with Z80/6502 decompressor ecosystem including Antonio Villena)
- **URL:** `https://github.com/einar-saukas/ZX0`
- **Transfer Status in `shrincspl-us`:** `refuted-negative`
- **Pinned Locator:** `ZX0 format spec` -- Interlaced Elias-gamma + rep0 LZ coding (refuted on non-geometric RV64IM uops).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Optimal LZ77 compressor using interlaced Elias gamma coding and last-offset (rep0) reuse for minimal-size decompressors. Benchmarked and refuted on shrincspl-us: pure ZX0 v2 loses +1,263..+1,641 B; structured uop + Exp-Golomb + rep0 loses +186..+369 B; even adding ZX0 rep0 (db == 0) to 3e1b5f06 loses +3..+15 B net due to LZ-tag splitting.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `refuted-negative`.
