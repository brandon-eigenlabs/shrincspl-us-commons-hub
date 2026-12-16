---
id: b2-verify-b3-keygen-cuts
title: "Stacking #970 Rodec Verifier (4,681 B) + #968 Bias-96 Packing + 2,550 B b3_keygen"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [massalin1987superoptimizer, solinas1999generalized, demoura2021lean4]
submissions: [d28afac2, 7725f64b, 4812213d]
relations:
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Stacking #970 Rodec Verifier (4,681 B) + #968 Bias-96 Packing + 2,550 B b3_keygen

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

PR #970/#973 pushed VF down to 4,681 B (1,070w + 401 B Rodec boot + divu loop) without yet applying #968's bias-96 packing on roWords[65]/[71]; stacking bias-96 onto Rodec + 150w b3_keygen (2,550 B) targets VF ~ 4,665 B & KG ~ 2,550 B.

## Test Protocol & Proof Obligation

- **Test:** Apply bias-96 roWords[65]/[71] omission inside Rodec unpacker and integrate KgOpt* (2,550 B) with full comparator <= 24 GiB replay.
- **Obligation:** Keep submission/ directory <= 1,000 entries, C <= 551,000 verify cycles (currently 249,144 own cyc <= 255,350), and comparator RSS < 24 GiB.

## Stop Criteria

Stop if bias-96 unpacker overhead inside Rodec exceeds saved rodata bytes or comparator RSS exceeds 22 GiB.
