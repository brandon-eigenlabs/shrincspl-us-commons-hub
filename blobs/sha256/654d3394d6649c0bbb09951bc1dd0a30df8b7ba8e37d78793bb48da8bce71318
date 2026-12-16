---
id: s2755-saturation-bounds
title: "S = 2,755 Saturation Bounds vs. Accepted S = 2,754 Coset-NTT Salt-Walk"
role: concept
status: verified
licence: CC-BY-4.0
cites: [bernstein2019sphincsplus, nist2024fips205, ren2026bgscc, kudinov2025shrincs, cohen2026layeredring]
submissions: [51500e80, cdb2e9f8, 7725f64b, c5cea5eb, 1b4e4930]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: bounds, target: negatives/s2754-impossibility-boundary.md }
  - { rel: motivates, target: leads/s2754-prime-salt-3tier-fold.md }
---

# S = 2,755 Saturation Bounds vs. Accepted S = 2,754 Coset-NTT Salt-Walk

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

At `S = 2,755` bytes (`22,040` bits) with uniform 92-bit salts and 2-stage folding, four constraints saturate: `0.006296` bits wire slack (`smallRad`), `94.81%` (`128/135`) `J9Bill`, `0.18-0.20%` exponential moment slack (`394,457/395,263` kg, `3,738,205/3,744,996` sg). **Officially accepted PR `#974`** (`1b4e4930`, `S = 2,754 B`, `A = 969,064 B`, score `184,818,780,520`, `promotionStatus = queued`) breaks this barrier via a `91`-bit secret prime-step salt walk (`p = 2^91 - 45` across 9 stride windows), a 3-tier coset-NTT leaf fold (`135*2^121-2^21+1`), and clipped weights (`lambda = 0.65`, `T = 111,237`), proving `544,857` verify cycles (`+5,943` headroom under `C = 200*S = 550,800`) and `+68.45B` kg / `+5.92B` sg cycle headroom.

## Anchored Citations & Submissions

- **Primary Citations:** [`bernstein2019sphincsplus`](../papers/bernstein2019sphincsplus.md), [`nist2024fips205`](../papers/nist2024fips205.md), [`ren2026bgscc`](../papers/ren2026bgscc.md), [`kudinov2025shrincs`](../papers/kudinov2025shrincs.md), [`cohen2026layeredring`](../papers/cohen2026layeredring.md)
- **Anchored Submissions:** [`51500e80`](../submissions/51500e80.md), [`cdb2e9f8`](../submissions/cdb2e9f8.md), [`7725f64b`](../submissions/7725f64b.md), [`c5cea5eb`](../submissions/c5cea5eb.md), [`1b4e4930`](../submissions/1b4e4930.md)
