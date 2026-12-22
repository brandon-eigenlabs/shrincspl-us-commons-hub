---
id: static-rans-split-zx0-crossover
title: "Refuted Classical Code Compression Families Below Crossover N* ≈ 2,200-2,400 Uops"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [ernst1997code, proebsting1995superoperators, cooper1999enhanced, larsson2000repair, lucco2000split, saukas2021zx0, duda2013ans]
submissions: [3f24492b-bc8e-44b7-802b-681b499c5908, d333153e-6f85-4b57-9601-e8b823f8a74d]
relations:
  - { rel: refutes, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: bounds, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Refuted Classical Code Compression Families Below Crossover N* ≈ 2,200-2,400 Uops

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Quantitative Diagnosis & Counterexample

Bit-exact prototypes against `3e1b5f06` (`kgUops64` `1,171` uops, `sgUopsOpt` `1,672` uops) refute: MTF/MRU register caches (`+9.8..+108.6 B`), columnar split streams (`+227..+476 B`), static rANS (`+88..+279 B`), ZX0/Exp-Golomb/rep0 (`+3..+1,641 B`), and superoperators/Re-Pair (`+15.5..+45.9 B`). Only `CtxRC-v5` (`RvExactRange`) wins above crossover `N* ≈ 2,200-2,400` uops.
