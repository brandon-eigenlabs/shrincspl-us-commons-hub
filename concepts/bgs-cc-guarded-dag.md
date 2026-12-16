---
id: bgs-cc-guarded-dag
title: "BGS-CC Guarded-Sharing DAG, CodeW, and SmallCw"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ren2026bgscc, ren2026bporsfp, wang2026bporscbfp, abri2025porsfp, qin2025cedrus, cover1973enumerative]
submissions: [dc263c83, 51500e80, 6d5b009a, 1b4e4930]
relations:
  - { rel: depends-on, target: concepts/s2755-saturation-bounds.md }
  - { rel: extends, target: concepts/matched-sparse-trees.md }
---

# BGS-CC Guarded-Sharing DAG, CodeW, and SmallCw

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Deploys a 15-round weighted few-time DAG (`CodeW` / `SmallCw`) with route-dependent round-0 owner counts `U in {16, 32, 64}`, step-1 radix `HI_1 = 143`, load-0/1 pair bounds (`CodeW.PairSmall.one_owner`), and 14 bounded-composition `DP < 48` tables (extended in `#974`/`#976`/`#979` with `lambda=0.65`, `T=111,237` clipped weights and 512-rank lane splits).

## Anchored Citations & Submissions

- **Primary Citations:** [`ren2026bgscc`](../papers/ren2026bgscc.md), [`ren2026bporsfp`](../papers/ren2026bporsfp.md), [`wang2026bporscbfp`](../papers/wang2026bporscbfp.md), [`abri2025porsfp`](../papers/abri2025porsfp.md), [`qin2025cedrus`](../papers/qin2025cedrus.md), [`cover1973enumerative`](../papers/cover1973enumerative.md)
- **Anchored Submissions:** [`dc263c83`](../submissions/dc263c83.md), [`51500e80`](../submissions/51500e80.md), [`6d5b009a`](../submissions/6d5b009a.md), [`1b4e4930`](../submissions/1b4e4930.md)
