---
id: b2-verify-b3-keygen-cuts
title: "Stacking Sub-4.8 KB b2_verify (#945 -4 B -> 4,764 B) and 2,550 B b3_keygen"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [massalin1987superoptimizer, solinas1999generalized, demoura2021lean4]
submissions: [8c57cd0c, 4fb0a7a7]
relations:
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Stacking Sub-4.8 KB b2_verify (#945 -4 B -> 4,764 B) and 2,550 B b3_keygen

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

Integrating b2_verify (4,768 -> 4,764 B with #945 vf_sib_ord/vf_lr_ord fusion) and 150w Tier-2 b3_keygen (2,550 B) with b4_sign pushes total A down to ~18,244-18,416 B (or < 17,600 B with Config B).

## Test Protocol & Proof Obligation

- **Test:** Port Lean modules KgOpt* and VfOpt* into submission tree, verify 16/16 emulator parity + tampered checks, and run full comparator <= 24 GiB replay.
- **Obligation:** Keep submission/ directory <= 1,000 entries and comparator peak RSS < 24 GiB.

## Stop Criteria

Stop if combined module count exceeds 1,000 entries or comparator peak RSS exceeds 22 GiB.
