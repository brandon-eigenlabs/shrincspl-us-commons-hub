---
id: bernstein2019sphincsplus
title: "The SPHINCS+ Signature Framework"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [bernstein2019sphincsplus]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/matched-sparse-trees.md }
  - { rel: cites, target: concepts/shared-octet-merges-bbo.md }
  - { rel: cites, target: concepts/cyclic-3chain-folding.md }
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# The SPHINCS+ Signature Framework

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Daniel J. Bernstein, Andreas Hülsing, Stefan Kölbl, Ruben Niederhagen, Joost Rijneveld, Peter Schwabe (2019)
- **Venue:** Proceedings of the 2019 ACM SIGSAC Conference on Computer and Communications Security (CCS '19), pp. 2129-2146
- **EPRINT:** `2019/655`
- **Transfer Status in `shrincspl-us`:** `surpassed`
- **Pinned Locator:** `Section 2-4` -- Standardized SPHINCS+ tweakable hashing and FORS baseline (7,856 B -> shrincspl-us 5,776 B baseline).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced FORS and tweakable hash functions; directly instantiated as the initial shrincspl-us benchmark baseline (S = 5,776 B, FORS k = 10, a = 13, 5-layer HT h = 45, WOTS w = 16). Surpassed by -3,021 B (-52.3%) at S = 2,755 B.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `surpassed`.
