---
id: ctxrc-v5-compacted-signer
title: "Compacted Config B CtxRC-v5 Signer and vmSgCode Reduction"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [lekatsas1999samc, pavlov1999lzma, christensen2013shrinkler, demoura2021lean4]
submissions: [96230b51, c5cea5eb, d06f160d]
relations:
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Compacted Config B CtxRC-v5 Signer and vmSgCode Reduction

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

CtxRC-v5 adaptive range coding (11-bit EMA) + Sign VM v5 overlap ideas shrink uncompacted RV64IM signers once transferred onto #979's 66,996 B S=2,754 Sign image.

## Test Protocol & Proof Obligation

- **Test:** Build compacted CtxRC-v5 guest + thinned RcDec + SgOptRcBoot chunked PTree decode proofs inside 24 GiB comparator RAM.
- **Obligation:** Prove chunked sgDecodePart theorems under <= 24 GiB comparator and HybRun < 2^36.

## Stop Criteria

Stop if chunked RcDec elaboration exceeds 18 GiB comparator RSS.
