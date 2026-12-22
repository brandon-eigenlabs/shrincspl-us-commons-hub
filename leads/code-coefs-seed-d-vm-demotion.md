---
id: code-coefs-seed-d-vm-demotion
title: "M_FTS Budget Tuning to Fund Full Cold Demotion on S = 2,754 B"
role: lead
status: benchmark-ready
licence: CC-BY-4.0
cites: [demoura2021lean4]
submissions: [fbacfd10-352b-4f4e-81e0-8bc1484c002b, 07411cb7-bcd9-48e2-9b9b-13da4a7c25fc]
relations:
  - { rel: motivates, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# M_FTS Budget Tuning to Fund Full Cold Demotion on S = 2,754 B

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `benchmark-ready`

## Hypothesis

Because #974/#979/#993/#1000 currently run ~62.81 B worst-case signing cycles (+5.91 B below 2^36 = 68.72 B), tuning M_FTS salt trials / hoisting hot loops will be essential to unlock cold bytecode-VM demotion without hitting the -2.62 B 2^36 overflow.

## Test Protocol & Proof Obligation

- **Test:** Check NumSheet.fuel rational bounds on S = 2,754 B under tightened M_FTS, measure cold penalties of candidate demoted blocks, and verify HybRun < 2^36.
- **Obligation:** Maintain total HybRun worst-case cycles strictly < 68,719,476,736 (2^36).

## Stop Criteria

Stop if reduced M_FTS breaks NumSheet.fuel moment bounds.
