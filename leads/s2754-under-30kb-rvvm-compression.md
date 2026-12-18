---
id: s2754-under-30kb-rvvm-compression
title: "Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ernst1997code, lekatsas1999samc, larmore1990package, demoura2021lean4]
submissions: [fa51ca0b, 07411cb7, d06f160d, 8c57cd0c, d31e404c, 6a59bab0, 1faf5c68, 14d5b6b5]
relations:
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Even after the 10-promotion descent from #976 (378,568 B) through #979 (159,068 B) to master #993 (59,124 B) and validating #1000 (55,001 B), S = 2,754 B programs STILL carry 12,409+ uncompressed native RV64IM instructions (~45-50 KB of ROM code with zero bytecode VM compression; contrast S=2,755 #962 at 18,542 B). Demoting cold Keygen and Sign code into a compact RvVm bytecode interpreter (Huffman+LZ or CtxRC-v5) while keeping hot inner loops native targets A < 30,000 B.

## Test Protocol & Proof Obligation

- **Test:** Profile instruction mix and cold/hot basic blocks on #993/#1000 images (KG 7.4-8.3 KB, SG 31.7-34.1 KB), size RvVm / KgVm / SgVm crossover, verify < 2^36 signing cycles under M_FTS tuning, and keep Lean module kernel RSS <= 6.5 GiB.
- **Obligation:** Keep C <= 550,800 verify cycles, Keygen/Sign < 2^36 cycles, debug.skipKernelTC false, and standalone comparator < 24 GiB.

## Stop Criteria

Stop demoting any hot block if worst-case HybRun cycles cross 2^36 or Verify cycles exceed 550,800.

## Edition 006 Update

Edition 006 update: master is now #1006 (d31e404c, 51,428 B = 7,988 KG + 31,024 SG + 12,416 VF) and the best open claim is #1008 (6a59bab0, 47,925 B). Still no S = 2,754 B entry interprets Sign or Verify. Proved signer bounds sit near 62.81e9 cycles against 2^36 (~5.9e9 headroom) while measured signing runs 0.7-0.84e9, so the proved bound, not measured cycles, limits how much Sign code can be interpreted. Verify headroom is tight: 707 cycles on master, 1,679 / 1,189 on #1008 / #1009.

## Edition 007 Update

Edition 007 update: master is now #1016 (1faf5c68, 47,089 B = 7,381 KG + 28,604 SG + 11,104 VF) and the lowest open claim is our #1022 (14d5b6b5, 45,665 B claimed, unverified). Still no S = 2,754 B entry interprets Sign or Verify; the wave's savings are native. Verify headroom stays tight (1,679 cycles proved on master; 463 claimed in the #1019/#1021 verifier), so any interpreted Verify code would first need more proof-only bound tightening like W2a.
