---
id: cold-verify-vm-refuted
title: "Cold Verifier Bytecode VM Is Net-Negative and Violates C <= 551,000"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [ernst1997code]
submissions: [6d5b009a-9613-4423-a012-04b2e3189fa8, 96230b51-e969-4ab6-9348-de56b9ba9522]
relations:
  - { rel: refutes, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# Cold Verifier Bytecode VM Is Net-Negative and Violates C <= 551,000

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Quantitative Diagnosis & Counterexample

Disassembly of `3e1b5f06` shows only `~372` cold verify words (`~744 B` gross LZ gain vs `640-840 B` interpreter+header cost) while `~28x` interpreted execution + boot decompression blows the strict `257,330` non-hash verification cycle budget (`C <= 551,000`). Native RV64IM + compressed `bootData` (`464 B` in `b2_verify` or `401 B` `Rodec` in `#970`) strictly dominates.
