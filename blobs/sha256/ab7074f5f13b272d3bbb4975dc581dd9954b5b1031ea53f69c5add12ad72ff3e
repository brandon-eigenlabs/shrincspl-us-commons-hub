---
id: code-coefs-seed-d-vm-demotion
title: "M_FTS=37.28M Cold Demotion of NAT_coefs (81w) and seed_d_emit (34w)"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [demoura2021lean4]
submissions: [fbacfd10, 3538cd2c]
relations:
  - { rel: motivates, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# M_FTS=37.28M Cold Demotion of NAT_coefs (81w) and seed_d_emit (34w)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `benchmark-ready`

## Hypothesis

Using #933 M_FTS = 37,277,696 (+5.64B to +6.65B HybRun spare cycles in b4_sign clean-rc-v2) to demote NAT_coefs (81w = 324 B, 1.92B worst-case VM delta) and seed_d_emit (34w = 136 B, runs in once) into CtxRC-v5 saves -280 to -340 B net.

## Test Protocol & Proof Obligation

- **Test:** Rebuild sign_clean_rc_v2 with keep_whole_coefs=False and demoted seed_d_emit; run test_sign.py (16/16 golden + tamper checks) and static HybRun cycle bound.
- **Obligation:** Maintain total HybRun worst-case cycles strictly < 68,719,476,736 (2^36) and preserve Match/SkelParams M_FTS = 37277696 soundness.

## Stop Criteria

Stop if total HybRun worst-case bound exceeds 2^36 or net CtxRC-v5 blob growth offsets >50% of saved native words.
