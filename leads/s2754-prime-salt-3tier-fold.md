---
id: s2754-prime-salt-3tier-fold
title: "S = 2,754 Barrett Coset-NTT, DP Boot Synthesis, Cycle Unlock & De-NOP (Realized 159,068 B in PR #979)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, solinas1999generalized, huelsing2022recovering, demoura2021lean4]
submissions: [d06f160d, 1b4e4930, cb7fce3f]
relations:
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: concepts/cyclic-3chain-folding.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# S = 2,754 Barrett Coset-NTT, DP Boot Synthesis, Cycle Unlock & De-NOP (Realized 159,068 B in PR #979)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Delivered in validating PR #979 (d06f160d, -809,996 B / -83.59% vs #974): 64-bit Barrett coset-NTT boot synth (S54BootNtt 199w, NTT_RECIP=0xf2b9d6480f2b9d64, -108,480 B KG / -109,408 B raw Sign), CodeTailEq post-0x1000 lifting (S54BootLift), +115,831 verify cycle unlock (VF_OWN 251,187->135,356) + 65w 47-row DP boot (-192,136 B Verify, 546,721<=550,800), and Blocks.tail/gap De-NOP (-208,696 B raw Sign).

## Test Protocol & Proof Obligation

- **Test:** Monitor PR #979 remote Benchmark & promotion over master #976 (378,568 B) and #978 (304,488 B), then compose with s2754-under-60kb-compression.
- **Obligation:** Maintain J9.ideal_secure_j9, verify C <= 550,800, < 2^36 keygen/sign cycles, and comparator PASS ('Your solution is okay!', 17.1-20.5 GiB).

## Stop Criteria

Close once #979 is promoted and follow-on sub-60 KB cuts supersede 159,068 B.
