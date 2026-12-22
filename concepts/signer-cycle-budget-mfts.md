---
id: signer-cycle-budget-mfts
title: "< 2^36 Signer Cycle Ceiling and M_FTS Cycle Conversion"
role: concept
status: verified
licence: CC-BY-4.0
cites: [huelsing2022recovering, koelbl2022note, fluhrer2024smaller]
submissions: [fbacfd10-352b-4f4e-81e0-8bc1484c002b, 3538cd2c-e3b7-4600-8d68-dc9e60f586dd, 7725f64b-897e-4843-9a72-7d7149f7382a, 07411cb7-bcd9-48e2-9b9b-13da4a7c25fc]
relations:
  - { rel: bounds, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: leads/code-coefs-seed-d-vm-demotion.md }
---

# < 2^36 Signer Cycle Ceiling and M_FTS Cycle Conversion

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Formal `CYCLE_LIMIT = 2^36 = 68,719,476,736` worst-case proof budget (`26` attempts + `M_FTS` salt trials). On `S = 2,754`, `#993`/`#1000` prove `cycleBound ~ 62.813 B` (`~5.91 B` spare below `2^36`), so tuning `M_FTS` + hot hoisting will be critical to fund `RvVm` bytecode demotion.

## Anchored Citations & Submissions

- **Primary Citations:** [`huelsing2022recovering`](../papers/huelsing2022recovering.md), [`koelbl2022note`](../papers/koelbl2022note.md), [`fluhrer2024smaller`](../papers/fluhrer2024smaller.md)
- **Anchored Submissions:** [`fbacfd10`](../submissions/fbacfd10.md), [`3538cd2c`](../submissions/3538cd2c.md), [`7725f64b`](../submissions/7725f64b.md), [`07411cb7`](../submissions/07411cb7.md)
