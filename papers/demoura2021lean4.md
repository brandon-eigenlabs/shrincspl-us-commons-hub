---
id: demoura2021lean4
title: "The Lean 4 Theorem Prover and Programming Language"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [demoura2021lean4]
relations:
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: cites, target: concepts/lean4-kernel-replay-hygiene.md }
---

# The Lean 4 Theorem Prover and Programming Language

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Leonardo de Moura, Sebastian Ullrich (2021)
- **Venue:** Automated Deduction - CADE 28, LNCS vol. 12699, pp. 625-635
- **DOI:** `10.1007/978-3-030-79876-5_37`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `CADE-28 S2-4` -- Lean 4 kernel & elaborator architecture (comparator WHNF replay cache behavior).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Describes the Lean 4 kernel, elaborator, and compiled execution architecture pinned at v4.33.1 by the shrincspl-us verification contract (lean4export + standalone comparator under a 24 GiB single-threaded replay cgroup). Directly governs the CI memory hygiene playbook: set_option Elab.async false, splitting UnsentTab60A..D (13 modules), BudCode.foldRowFast let-hoisting (-11.55 GiB), SkelCorrFts splitting, avoiding coarse import Mathlib.Tactic (#930 exit-255), explicit 4-case CodeWMeanThy.last_le (#925 exit-139 fix in #932), and single-iteration loop lemma extraction so symRun Result ASTs never unfold inside omega.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
