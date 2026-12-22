---
id: codewmeanthy-last-le-oom-exit139
title: "CodeWMeanThy.last_le Simplifier Panic (exit 139) and import Mathlib.Tactic Parallel OOM (exit 255)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [demoura2021lean4]
submissions: [96230b51-e969-4ab6-9348-de56b9ba9522, 90955dd8-c33b-4ed9-9bae-f8418f49c606, 1770d4f4-077d-46e9-849a-589661288c46]
relations:
  - { rel: bounds, target: concepts/lean4-kernel-replay-hygiene.md }
---

# CodeWMeanThy.last_le Simplifier Panic (exit 139) and import Mathlib.Tactic Parallel OOM (exit 255)

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Quantitative Diagnosis & Counterexample

In `#925` (`96230b51`), `fin_cases c <;> simp [ind]` inside `CodeWMeanThy.last_le` triggered `36` internal Lean simplifier panics crashing Linux CI with `exit 139`. In `#930` (`90955dd8`), switching to `import Mathlib.Tactic` + `decide +kernel` caused parallel `lake build` inside the `24 GiB` cgroup to fail across `~24` modules with `exit 255`. Fixed in `#932` (`1770d4f4`) by targeted imports + 4 explicit `ind_iff`/`ind_t` cases (`0` panics).
