---
id: ctxrc-v5-compacted-signer
title: "Porting CtxRC-v5 / Huffman+LZVM Signer Onto S = 2,754 B (#993/#1000)"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [lekatsas1999samc, pavlov1999lzma, christensen2013shrinkler, demoura2021lean4]
submissions: [96230b51-e969-4ab6-9348-de56b9ba9522, c5cea5eb-c3f9-45d7-bbeb-904a61eda3f8, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9]
relations:
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Porting CtxRC-v5 / Huffman+LZVM Signer Onto S = 2,754 B (#993/#1000)

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

CtxRC-v5 adaptive range coding (11-bit EMA) or #962/#975 Huffman+LZ VM (192-207w) beats native RV64IM steeply above N* ~ 2,200 uops — on S = 2,754 B where Sign still has ~6,839 instructions (27,356 B code), VM compression promises -15,000 to -22,000 B alone.

## Test Protocol & Proof Obligation

- **Test:** Build chunked SgOptRcBoot / Huffman+LZVM proofs over S = 2,754 Sign blocks inside <= 24 GiB comparator RAM and < 2^36 HybRun cycles.
- **Obligation:** Prove chunked decode theorems with debug.skipKernelTC false and HybRun < 2^36.

## Stop Criteria

Stop if chunked RcDec elaboration exceeds 18 GiB comparator RSS.
