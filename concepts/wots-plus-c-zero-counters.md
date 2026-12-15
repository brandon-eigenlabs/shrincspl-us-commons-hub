---
id: wots-plus-c-zero-counters
title: "Zero-Checksum WOTS+C Grinding and 1-Level Unranking"
role: concept
status: verified
licence: CC-BY-4.0
cites: [bos1992provably, huelsing2013wotsplus, huelsing2022sphincsplusc, perin2021wotscs, cover1973enumerative, zambonin2026iwoca]
submissions: [f1281391, 36e957eb, 6d5b009a]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: leads/build-dp0-deunroll-runtime-cw.md }
---

# Zero-Checksum WOTS+C Grinding and 1-Level Unranking

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Eliminates both WOTS checksums (`htV = 440/399` across `htN = [512, 992, 512, 412]`) and all explicit grinding counters (`htMaxCtr = 1`, `htB = [34, 31, 34, 34]`), unranking 144-bit targets via a 1-level balanced split (`htLeft=11, htRight in {10,11}`) and `64`-bit sliding-window `CODE_build_dp0_only`.

## Anchored Citations & Submissions

- **Primary Citations:** [`bos1992provably`](../papers/bos1992provably.md), [`huelsing2013wotsplus`](../papers/huelsing2013wotsplus.md), [`huelsing2022sphincsplusc`](../papers/huelsing2022sphincsplusc.md), [`perin2021wotscs`](../papers/perin2021wotscs.md), [`cover1973enumerative`](../papers/cover1973enumerative.md), [`zambonin2026iwoca`](../papers/zambonin2026iwoca.md)
- **Anchored Submissions:** [`f1281391`](../submissions/f1281391.md), [`36e957eb`](../submissions/36e957eb.md), [`6d5b009a`](../submissions/6d5b009a.md)
