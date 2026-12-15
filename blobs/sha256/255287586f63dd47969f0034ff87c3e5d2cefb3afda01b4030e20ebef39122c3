---
id: harvard-kgvm-sgvm-architecture
title: "Harvard KgVm and Hybrid SgVm Callback Trampoline"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ernst1997code, massalin1987superoptimizer, demoura2021lean4]
submissions: [ea40090b, 96230b51, 1770d4f4, 38b26240, 4fb0a7a7, 8c57cd0c]
relations:
  - { rel: depends-on, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: bounds, target: negatives/cold-verify-vm-refuted.md }
---

# Harvard KgVm and Hybrid SgVm Callback Trampoline

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Exploits `ShrincsGolf/Riscv.lean` strict Harvard split to unpack immutable 64-bit uops into `[0xfd0000, 0xfe0000)` (`SafeSteps`), shrinking cold RV64IM from `4 B/word` to `~1.6-2.1 B/word` (`150-151w` `KgVm`; `194w` `#953` / `199w` `#959` `vmSgCode` + `HybRun` `NAT_PC_vm_cb`).

## Anchored Citations & Submissions

- **Primary Citations:** [`ernst1997code`](../papers/ernst1997code.md), [`massalin1987superoptimizer`](../papers/massalin1987superoptimizer.md), [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`ea40090b`](../submissions/ea40090b.md), [`96230b51`](../submissions/96230b51.md), [`1770d4f4`](../submissions/1770d4f4.md), [`38b26240`](../submissions/38b26240.md), [`4fb0a7a7`](../submissions/4fb0a7a7.md), [`8c57cd0c`](../submissions/8c57cd0c.md)
