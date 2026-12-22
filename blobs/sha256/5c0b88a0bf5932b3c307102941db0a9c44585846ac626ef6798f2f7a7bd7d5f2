---
id: lean4-kernel-replay-hygiene
title: "Lean 4 Kernel Replay Memory Hygiene (27.7 -> 6.26 GiB Modules)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [demoura2021lean4]
submissions: [271e22c9-f20e-412e-aaeb-57421c107acc, 1770d4f4-077d-46e9-849a-589661288c46, 1b4e4930-2b30-4717-b799-b5c2f9ff13ed, cb7fce3f-4927-4dfc-9f2b-1d2f1b7879e5, d06f160d-672d-42b9-8d25-8821b984cf3c, c39279f6-c76e-4916-8cb1-c9787ba30f1f]
relations:
  - { rel: bounds, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: bounds, target: negatives/codewmeanthy-last-le-oom-exit139.md }
---

# Lean 4 Kernel Replay Memory Hygiene (27.7 -> 6.26 GiB Modules)

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Prevents `24 GiB` CI OOM (`exit 255`): `#979` parameterized over opaque `(oldImg : Image)` and opaque `Word` limb lemmas (`<= 6.26 GiB`, `debug.skipKernelTC false`, comparator PASS), and `#983` / `#991` / `#993` / `#1000` maintain `debug.skipKernelTC` completely eliminated (`<= 6.6 GiB` peak).

## Anchored Citations & Submissions

- **Primary Citations:** [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`271e22c9`](../submissions/271e22c9.md), [`1770d4f4`](../submissions/1770d4f4.md), [`1b4e4930`](../submissions/1b4e4930.md), [`cb7fce3f`](../submissions/cb7fce3f.md), [`d06f160d`](../submissions/d06f160d.md), [`c39279f6`](../submissions/c39279f6.md)
