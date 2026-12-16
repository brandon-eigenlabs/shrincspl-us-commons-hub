---
id: build-dp0-deunroll-runtime-cw
title: "1x De-Unrolling of CODE_build_dp0_only and Runtime cw DP Generation"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [cover1973enumerative, zambonin2026iwoca]
submissions: [6d5b009a, d06f160d]
relations:
  - { rel: motivates, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: motivates, target: concepts/bgs-cc-guarded-dag.md }
---

# 1x De-Unrolling of CODE_build_dp0_only and Runtime cw DP Generation

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

Runtime DP generation (proven on S=2,754 at 47 rows in #979 S54BootDp 65w) combined with 8x-unrolled DP synth & 1x de-unrolling targets -42,000 B across S=2,754 Verify.

## Test Protocol & Proof Obligation

- **Test:** Verify non-verify first on signer, then port rolled/runtime DP onto Verify inside C <= 550,800.
- **Obligation:** Prove loop-rolled WotsDp equivalence inside <= C = 200 * S.

## Stop Criteria

Stop if rolled DP synthesis exceeds remaining verify cycle headroom.
