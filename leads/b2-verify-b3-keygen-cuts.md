---
id: b2-verify-b3-keygen-cuts
title: "Stacking #975 Sub-18K Images (VF 4,585 B / KG 2,924 B) + #968 Signer + 2,550 B b3_keygen"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [massalin1987superoptimizer, solinas1999generalized, demoura2021lean4]
submissions: [c5cea5eb, 7725f64b, 4812213d]
relations:
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Stacking #975 Sub-18K Images (VF 4,585 B / KG 2,924 B) + #968 Signer + 2,550 B b3_keygen

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

PR #975 (c5cea5eb, A=17,961 B) pushed VF down to 4,585 B (1,046w + 401 B 59w Rodec boot, branchless vf_lr_ord -> RootInput, inline pk_hash_loop, 250,237 own cyc) and KG to 2,924 B (byte-16 MAX_HLEN=10 overlap); grafting #975 KG (2,924 B) & VF (4,585 B) onto #973 SG (10,400 B) yields ~17,909 B, or ~17,535 B with 2,550 B b3_keygen.

## Test Protocol & Proof Obligation

- **Test:** Verify image-level module independence across KeygenTopOk / SgHybTop / VerifyOk, check <= 1,000 files, and run full comparator <= 24 GiB replay.
- **Obligation:** Keep submission/ directory <= 1,000 entries, C <= 551,000 verify cycles (currently +5,112 headroom), and comparator RSS < 24 GiB.

## Stop Criteria

Stop if S=2,754 (PR #974, accepted) renders S=2,755 program-byte reductions strictly dominated on the global leaderboard.
