---
id: lean4-kernel-replay-hygiene
title: "Lean 4 Kernel Replay Memory Hygiene (27.7 -> 6.26 GiB Modules)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [demoura2021lean4]
submissions: [271e22c9, 1770d4f4, 1b4e4930, cb7fce3f, d06f160d]
relations:
  - { rel: bounds, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: bounds, target: negatives/codewmeanthy-last-le-oom-exit139.md }
---

# Lean 4 Kernel Replay Memory Hygiene (27.7 -> 6.26 GiB Modules)

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Prevents `24 GiB` CI OOM (`exit 255` seen in `#976` `Test PR` `49719094077` after dropping `skipKernelTC` across 930 modules): `#979` found transparent `let`-bindings of `Ntt.data` and multi-instruction `SymState.toState` carry DAGs inside `simp`/`rfl`/`omega` spiked WHNF RSS to `27.7 GiB`; parameterizing over opaque `(oldImg : Image)` hypotheses and opaque `Word` limb lemmas dropped all `45/45` modules to `<= 6.26 GiB` (`debug.skipKernelTC false`), with standalone `comparator` passing `'Your solution is okay!'` (`17.1-20.5 GiB` dirty).

## Anchored Citations & Submissions

- **Primary Citations:** [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`271e22c9`](../submissions/271e22c9.md), [`1770d4f4`](../submissions/1770d4f4.md), [`1b4e4930`](../submissions/1b4e4930.md), [`cb7fce3f`](../submissions/cb7fce3f.md), [`d06f160d`](../submissions/d06f160d.md)
