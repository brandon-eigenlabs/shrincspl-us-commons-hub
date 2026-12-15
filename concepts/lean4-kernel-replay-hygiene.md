---
id: lean4-kernel-replay-hygiene
title: "Lean 4 Kernel Replay Memory Hygiene (28.46 -> 16.91 GiB)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [demoura2021lean4]
submissions: [271e22c9, 6d5b009a, d333153e, 96230b51, 90955dd8, 1770d4f4]
relations:
  - { rel: bounds, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: bounds, target: negatives/codewmeanthy-last-le-oom-exit139.md }
---

# Lean 4 Kernel Replay Memory Hygiene (28.46 -> 16.91 GiB)

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Eliminates `24 GiB` CI `comparator` / `lake build` OOMs by `let`-hoisting `BudCode.foldRow` (`-11.55 GiB`), splitting `UnsentTab60` into 13 modules + `SkelCorrFts` slices, setting `set_option Elab.async false` on chunked `Boot` decoders, keeping targeted Mathlib imports, and splitting `CodeWMeanThy.last_le` into 4 panic-free cases (`36 -> 0` panics).

## Anchored Citations & Submissions

- **Primary Citations:** [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`271e22c9`](../submissions/271e22c9.md), [`6d5b009a`](../submissions/6d5b009a.md), [`d333153e`](../submissions/d333153e.md), [`96230b51`](../submissions/96230b51.md), [`90955dd8`](../submissions/90955dd8.md), [`1770d4f4`](../submissions/1770d4f4.md)
