---
id: harvard-kgvm-sgvm-architecture
title: "Harvard KgVm, Hybrid SgVm, and Cross-Author Image Grafting"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ernst1997code, massalin1987superoptimizer, demoura2021lean4]
submissions: [ea40090b, 96230b51, cdb2e9f8, 4812213d, d28afac2, 7725f64b]
relations:
  - { rel: depends-on, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: bounds, target: negatives/cold-verify-vm-refuted.md }
---

# Harvard KgVm, Hybrid SgVm, and Cross-Author Image Grafting

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Strict Harvard split unpacks compressed 64-bit uops into `[0xfd0000, 0xfe0000)` (`SafeSteps`), while `KeygenTopOk`, `SgHybTop`, and `VerifyOk` remain independent certificates — enabling `#973` (`18,037 B`) to graft `#968` KG (`2,956 B`) + SG (`10,412->10,400 B`) onto `#970` VF (`4,689->4,681 B`).

## Anchored Citations & Submissions

- **Primary Citations:** [`ernst1997code`](../papers/ernst1997code.md), [`massalin1987superoptimizer`](../papers/massalin1987superoptimizer.md), [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`ea40090b`](../submissions/ea40090b.md), [`96230b51`](../submissions/96230b51.md), [`cdb2e9f8`](../submissions/cdb2e9f8.md), [`4812213d`](../submissions/4812213d.md), [`d28afac2`](../submissions/d28afac2.md), [`7725f64b`](../submissions/7725f64b.md)
