---
id: s2754-under-60kb-compression
title: "Pushing S = 2,754 B Below A < 60,000 B via LZSS Boot, 8x DP Synth, Rolled Verify, & 6x Leaf-Fold Dedup"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, lekatsas1999samc, demoura2021lean4]
submissions: [d06f160d, cb7fce3f]
relations:
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Pushing S = 2,754 B Below A < 60,000 B via LZSS Boot, 8x DP Synth, Rolled Verify, & 6x Leaf-Fold Dedup

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

PR #979 (d06f160d, S=2,754 B, A=159,068 B) still retains 39,184 B of uncompressed .data plus unrolled Verify & 6x duplicated fold_leafCode. Three follow-on cuts target A < 60,000 B: (a) LZSS/RLE boot unpacker for the remaining 39,184 B .data (~-17,000 B); (b) 8x-unrolled DP synth (38.7k cycles) + loop-rolling Verify's unrolled CODE_unpack_suffix / pathRouteCode / wireChainCode (~-42,000 B); and (c) deduplicating 6x stamped fold_leafCode + CtxRC-v5 Hybrid-VM demotion in Sign (~-25,000 B).

## Test Protocol & Proof Obligation

- **Test:** Stage each cut independently on top of #979 S54BootLift/BootNtt/BootDp, verify rv_emu cycles <= 550,800 (currently [502,507, 505,745] / 546,721 worst-case), check <= 6.26 GiB per-module RSS with debug.skipKernelTC false, and run standalone comparator.
- **Obligation:** Keep C <= 550,800 verify cycles, < 2^36 keygen/sign cycles, <= 1,000 entries under submission/, and comparator replay inside 24 GiB.

## Stop Criteria

Stop any rolling/VM pass if Verify worst-case cycles exceed 550,800 or per-module elaboration RSS approaches 20 GiB.
