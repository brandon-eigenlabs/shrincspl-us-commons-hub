---
id: s2754-prime-salt-3tier-fold
title: "S = 2,754 Boot-Synthesizer & De-NOP Compression (969,064 -> 396,120 B, -572,944 B)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, solinas1999generalized, huelsing2022recovering, demoura2021lean4]
submissions: [1b4e4930, b4382b37]
relations:
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: concepts/cyclic-3chain-folding.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# S = 2,754 Boot-Synthesizer & De-NOP Compression (969,064 -> 396,120 B, -572,944 B)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

PR #974 (1b4e4930, accepted & queued, S=2,754, A=969,064 B, C=550,800) leaves 572,944 B of flat unrolled tables and NOP padding in Keygen (120,840 B) and Sign (576,376 B). Applying verified boot synthesis + De-NOP cuts A by -572,944 B to 396,120 B while leaving Verify (271,848 B, 544,857 proved cyc, +5,943 headroom) untouched: 64-bit Barrett coset-NTT table synthesis (199w, -108,480 B on KG 120,840 -> 12,360 B, 953,615 boot cyc), 47-row palindromic DP synthesis (309w combined boot, -300,684 B on Sign, 1,060,576 boot cyc), and zero-cycle Blocks.tail NOP compaction (-163,780 B on Sign 576,376 -> 111,912 B).

## Test Protocol & Proof Obligation

- **Test:** Emit 199w Barrett KG boot + 309w combined DP/coset-NTT Sign boot + Blocks.tail De-NOP in S54 machine layer; verify keygen (+68.45B cyc headroom vs 265.67M baseline), sign (+5.92B cyc headroom vs 62.80B baseline), and replay full Lean solution inside 24 GiB comparator.
- **Obligation:** Maintain J9.ideal_secure_j9 (91-bit p=2^91-45 stride salt, 3-tier coset-NTT leaf fold, clipped lambda=0.65/T=111,237 weights), verify C <= 200*S = 550,800 (544,857 cyc, <= 2,259 comps), < 2^36 keygen/sign cycles, and < 24 GiB comparator RSS.

## Stop Criteria

Stop if boot synthesis pushes sign worst-case cycles above 2^36 (-5.92B headroom remaining) or if Verify coset-NTT/DP decompression pushes verify cycles above 550,800 (+5,943 headroom).
