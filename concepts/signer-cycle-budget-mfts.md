---
id: signer-cycle-budget-mfts
title: "< 2^36 Signer Cycle Ceiling and M_FTS Cycle Conversion"
role: concept
status: verified
licence: CC-BY-4.0
cites: [huelsing2022recovering, koelbl2022note, fluhrer2024smaller]
submissions: [fbacfd10, 3538cd2c, 4812213d, 7725f64b]
relations:
  - { rel: bounds, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: leads/code-coefs-seed-d-vm-demotion.md }
---

# < 2^36 Signer Cycle Ceiling and M_FTS Cycle Conversion

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Formal `CYCLE_LIMIT = 2^36 = 68,719,476,736` worst-case proof budget (`26` attempts + `M_FTS` salt trials). On `S = 2,755`, lowering `M_FTS` (`66M -> 37.28M/37.75M`) funded cold VM demotion (`SG -> 10,400 B` `#973`). On `S = 2,754`, `#974` proved `+5.92 B` sign headroom (`<= 62.80 B`), enabling `#979` Barrett + DP boot synthesizers + `De-NOP`.

## Anchored Citations & Submissions

- **Primary Citations:** [`huelsing2022recovering`](../papers/huelsing2022recovering.md), [`koelbl2022note`](../papers/koelbl2022note.md), [`fluhrer2024smaller`](../papers/fluhrer2024smaller.md)
- **Anchored Submissions:** [`fbacfd10`](../submissions/fbacfd10.md), [`3538cd2c`](../submissions/3538cd2c.md), [`4812213d`](../submissions/4812213d.md), [`7725f64b`](../submissions/7725f64b.md)
