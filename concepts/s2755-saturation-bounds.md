---
id: s2755-saturation-bounds
title: "S = 2,755 Quantitative Four-Boundary Saturation"
role: concept
status: verified
licence: CC-BY-4.0
cites: [bernstein2019sphincsplus, nist2024fips205, ren2026bgscc, kudinov2025shrincs, cohen2026layeredring]
submissions: [51500e80, 38b26240, 8c57cd0c]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: bounds, target: negatives/s2754-impossibility-boundary.md }
---

# S = 2,755 Quantitative Four-Boundary Saturation

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

At `S = 2,755` bytes (`22,040` bits), four independent constraints saturate simultaneously: `0.006296` bits wire slack (`smallRad`), `94.81%` (`128/135`) `J9Bill` per-query budget (`0.9994 * 2^-127` total), `0.18-0.20%` exponential moment slack (`394,457 / 395,263` kg, `3,738,205 / 3,744,996` sg), and exhaustion of 1992-2026 stateless HBS primitives.

## Anchored Citations & Submissions

- **Primary Citations:** [`bernstein2019sphincsplus`](../papers/bernstein2019sphincsplus.md), [`nist2024fips205`](../papers/nist2024fips205.md), [`ren2026bgscc`](../papers/ren2026bgscc.md), [`kudinov2025shrincs`](../papers/kudinov2025shrincs.md), [`cohen2026layeredring`](../papers/cohen2026layeredring.md)
- **Anchored Submissions:** [`51500e80`](../submissions/51500e80.md), [`38b26240`](../submissions/38b26240.md), [`8c57cd0c`](../submissions/8c57cd0c.md)
