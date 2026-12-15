---
id: build-dp0-deunroll-runtime-cw
title: "1x De-Unrolling of CODE_build_dp0_only and Runtime cw DP Generation"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [cover1973enumerative, zambonin2026iwoca]
submissions: [6d5b009a]
relations:
  - { rel: motivates, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: motivates, target: concepts/bgs-cc-guarded-dag.md }
---

# 1x De-Unrolling of CODE_build_dp0_only and Runtime cw DP Generation

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

Once Wave-2 rANS frees ~52,000+ verify cycles, collapsing 4x unrolled CODE_build_dp0_only to 1x (-120 B across sign+verify) and computing CodeW SmallCw DP tables dynamically (-80 to -140 B) yields -200 to -260 B.

## Test Protocol & Proof Obligation

- **Test:** Verify non-verify first on signer (cycles free vs 2^36, -60 B immediate), then port 1x dp0 + runtime cw DP onto verify under freed rANS cycle headroom.
- **Obligation:** Prove loop-rolled WotsDp and runtime SmallCw equivalence inside <= 551,000 verify cycles.

## Stop Criteria

Stop if unrolled-to-rolled verify cycle cost exceeds freed cycle budget after rANS.
