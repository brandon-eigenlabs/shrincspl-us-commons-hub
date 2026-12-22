---
id: s2754-impossibility-boundary
title: "Local Knobs at S <= 2,754 Fail Without Secret-Step Salt & 3-Tier Coset-NTT Fold"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [ren2026bgscc, cohen2026layeredring]
submissions: [51500e80-16a8-4f5c-93fd-4f18905a11a3, fbacfd10-352b-4f4e-81e0-8bc1484c002b, 1b4e4930-2b30-4717-b799-b5c2f9ff13ed]
relations:
  - { rel: bounds, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: leads/s2753-signature-feasibility.md }
---

# Local Knobs at S <= 2,754 Fail Without Secret-Step Salt & 3-Tier Coset-NTT Fold

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Quantitative Diagnosis & Counterexample

On the standard uniform-salt + 2-stage fold scheme (`51500e80`), every single-knob attempt to cut `S = 2,755 -> 2,754` breaks constraints: `HI_A: 135 -> 130` (`9.20 b`) pushes `J9Bill` from `94.81%` -> `98.46%` (exceeding `0.9994`), truncating a uniform 92-bit salt inflates Chernoff cap `256x`, and extra grinding requires `~24,000` compressions vs `6,791` moment slack. Promoted PR `#974` (`1b4e4930`) circumvents this local optimum by changing three global primitives simultaneously: a `91`-bit salt walked with a secret prime step (`p = 2^91 - 45`) charged in 9 stride windows, a 3-tier coset-NTT leaf fold over `135*2^121 - 2^21 + 1`, and clipped weights (`lambda = 0.65`, `T = 111,237`).
