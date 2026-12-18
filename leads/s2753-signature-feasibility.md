---
id: s2753-signature-feasibility
title: "Breaking S = 2,754 -> S = 2,753 B (22,024 Bits, -67,108,864 Score Points)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, cohen2026layeredring, huelsing2022recovering, demoura2021lean4]
submissions: [1b4e4930, fa51ca0b, aae8d763]
relations:
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: motivates, target: concepts/unsenttab60-moment-hulls.md }
---

# Breaking S = 2,754 -> S = 2,753 B (22,024 Bits, -67,108,864 Score Points)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Every 1 byte cut from signature size S gains 2^26 = 67,108,864 score points, outweighing the entire 59,124 B master (#993) or 55,001 B validating (#1000) program budget by >1,100x. An active feasibility probe tests shaving >= 8 wire bits across secret-step prime-salt stride packing, 3-tier coset-NTT leaf fold parameters, clipped CodeW/HT radices (J9.ideal_secure_j9), lambda=16 moment hulls, and C <= 550,600 (N_verify <= 2,258).

## Test Protocol & Proof Obligation

- **Test:** Enumerate joint (prime-step salt bits, stride windows, FTS owner caps, HT layer radices, clipped weights) satisfying J9 security, E[2^(16*N_kg/395,263)] <= 2^16, E[2^(16*N_sg/3,744,996)] <= 2^16, and <= 2,258 verify hashes, then formalize in S53*/J9Sec before porting compressed RV64IM images.
- **Obligation:** Maintain PR[Adv] <= Q/2^127, completeness >= 1 - 2^-128, C <= 550,600 verify cycles, < 2^36 signing cycles, and <= 24 GiB comparator replay.

## Stop Criteria

Close/refute if exhaustive moment + J9 + N_verify <= 2,258 LP/convex-hull search establishes bit-level infeasibility below 22,032 bits without breaking J9 or lambda=16.

## Edition 006 Update

Edition 006 update: no S = 2,753 B submission exists through PR #1010. #1010 (aae8d763, @sharpbound) reported a negative sweep reproducing the S2769 constraints (22,032 wire bits, 2,259 verify comparisons) with a ~7.3-bit (~46,000 signing-compression) shortfall, but #1010 failed CI, so the sweep is unverified. If it holds, this lead needs a scheme change rather than parameter retuning.

## Edition 007 Update

Edition 007 update: still no S = 2,753 B submission through PR #1022; every entry in the overnight wave (#1011-#1022) keeps S = 2,754 B and the 22,032-bit layout, and the #1010 negative sweep remains unverified.
