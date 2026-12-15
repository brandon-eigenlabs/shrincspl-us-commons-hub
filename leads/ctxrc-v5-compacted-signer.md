---
id: ctxrc-v5-compacted-signer
title: "Compacted Config B CtxRC-v5 Signer and vmSgCode Reduction (10,597 B -> ~10,150 B)"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [lekatsas1999samc, pavlov1999lzma, christensen2013shrinkler, demoura2021lean4]
submissions: [96230b51, 4fb0a7a7, 8c57cd0c]
relations:
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Compacted Config B CtxRC-v5 Signer and vmSgCode Reduction (10,597 B -> ~10,150 B)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `proof-obligation`

## Hypothesis

Compacting dead guest slots (Config B: 3,108 uops, 6,064 B CtxRC-v5, 10,597 B total) and trimming vmSgCode (297w toward #953 194w / #959 199w, plus sgData 693 -> 656 B and #940 natSgCode cuts) cuts SG below 10,300 B.

## Test Protocol & Proof Obligation

- **Test:** Build compacted CtxRC-v5 guest + thinned RcDec + SgOptRcBoot chunked PTree decode proofs inside 24 GiB comparator RAM.
- **Obligation:** Prove all chunked sgDecodePart theorems under Elab.async false within 24 GiB CI cgroup and maintain HybRun < 2^36.

## Stop Criteria

Stop if chunked RcDec elaboration exceeds 18 GiB comparator RSS or 1,000-file submission cap.
