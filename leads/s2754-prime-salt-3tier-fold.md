---
id: s2754-prime-salt-3tier-fold
title: "S = 2,754 Scheme (91-bit Secret-Step Salt + 3-Tier Coset-NTT Fold) on Compact RV64IM Images"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, solinas1999generalized, huelsing2022recovering]
submissions: [1b4e4930, b4382b37]
relations:
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: concepts/cyclic-3chain-folding.md }
---

# S = 2,754 Scheme (91-bit Secret-Step Salt + 3-Tier Coset-NTT Fold) on Compact RV64IM Images

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

PR #974 (1b4e4930, S=2,754, A=969,064 B) shows 22,032-bit signatures are Lean-feasible via a 91-bit salt mod p=2^91-45 (9 stride windows), 3-tier coset-NTT leaf fold mod 135*2^121-2^21+1, and clipped weights (lambda=0.65, T=111,237). Porting #974 onto a compact Hybrid-VM/Rodec RV64IM codebase targets A ~ 20,000-40,000 B instead of 969 KB.

## Test Protocol & Proof Obligation

- **Test:** Monitor #974 (benchmark 49677317983); isolate S54/{Stride,S54F,S54W} parameter/security bundle and port b2_verify/Rodec + KgVm + CtxRC-v5 SgVm incrementally under 24 GiB comparator.
- **Obligation:** Maintain J9.ideal_secure_j9 (no open hypotheses), N_verify <= 2,259, C <= 550,800, < 2^36 signing cycles, and 24 GiB CI replay.

## Stop Criteria

Stop if #974 fails remote Yukon grading or if 3-tier coset-NTT verifier overhead exceeds C = 550,800 on compact RV64IM without heavy unrolling.
