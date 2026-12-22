---
id: bgs-cc-guarded-dag
title: "BGS-CC Guarded-Sharing DAG, CodeW, and SmallCw"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ren2026bgscc, ren2026bporsfp, wang2026bporscbfp, abri2025porsfp, qin2025cedrus, cover1973enumerative]
submissions: [dc263c83-9bee-4bd6-b5ee-3a2f9be17cf1, 51500e80-16a8-4f5c-93fd-4f18905a11a3, 6d5b009a-9613-4423-a012-04b2e3189fa8, 1b4e4930-2b30-4717-b799-b5c2f9ff13ed]
relations:
  - { rel: http://purl.org/dc/terms/requires, target: concepts/s2755-saturation-bounds.md }
  - { rel: extends, target: concepts/matched-sparse-trees.md }
---

# BGS-CC Guarded-Sharing DAG, CodeW, and SmallCw

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Deploys a 15-round weighted few-time DAG (`CodeW` / `SmallCw`) with route-dependent round-0 owner counts `U in {16, 32, 64}`, step-1 radix `HI_1 = 143`, load-0/1 pair bounds (`CodeW.PairSmall.one_owner`), and 14 bounded-composition `DP < 48` tables (extended in `#974..#993` with `lambda=0.65`, `T=111,237` clipped weights and 512-rank lane splits).

## Anchored Citations & Submissions

- **Primary Citations:** [`ren2026bgscc`](../papers/ren2026bgscc.md), [`ren2026bporsfp`](../papers/ren2026bporsfp.md), [`wang2026bporscbfp`](../papers/wang2026bporscbfp.md), [`abri2025porsfp`](../papers/abri2025porsfp.md), [`qin2025cedrus`](../papers/qin2025cedrus.md), [`cover1973enumerative`](../papers/cover1973enumerative.md)
- **Anchored Submissions:** [`dc263c83`](../submissions/dc263c83.md), [`51500e80`](../submissions/51500e80.md), [`6d5b009a`](../submissions/6d5b009a.md), [`1b4e4930`](../submissions/1b4e4930.md)
