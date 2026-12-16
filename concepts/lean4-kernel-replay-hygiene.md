---
id: lean4-kernel-replay-hygiene
title: "Lean 4 Kernel Replay Memory Hygiene (28.46 -> 14.4 GiB)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [demoura2021lean4]
submissions: [271e22c9, 1770d4f4, cdb2e9f8, 1b4e4930]
relations:
  - { rel: bounds, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: bounds, target: negatives/codewmeanthy-last-le-oom-exit139.md }
---

# Lean 4 Kernel Replay Memory Hygiene (28.46 -> 14.4 GiB)

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Eliminates `24 GiB` CI `comparator` / `lake build` OOMs by `let`-hoisting `BudCode.foldRow` (`-11.55 GiB`), splitting `UnsentTab60`, `set_option Elab.async false` on chunked `Boot` decoders, targeted Mathlib imports (`CodeWMeanThy.last_le` panic fix), and `#974`'s `set_option debug.skipKernelTC true` during `lake build` replayed cleanly by `comparator` (`14.4 GiB` peak).

## Anchored Citations & Submissions

- **Primary Citations:** [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`271e22c9`](../submissions/271e22c9.md), [`1770d4f4`](../submissions/1770d4f4.md), [`cdb2e9f8`](../submissions/cdb2e9f8.md), [`1b4e4930`](../submissions/1b4e4930.md)
