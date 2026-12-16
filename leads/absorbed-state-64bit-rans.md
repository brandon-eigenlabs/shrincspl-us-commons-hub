---
id: absorbed-state-64bit-rans
title: "64-Bit Absorbed-State rANS Replacing 40-Limb FracCodec"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [duda2009ans, duda2013ans]
submissions: [6d5b009a, 3f24492b]
relations:
  - { rel: motivates, target: concepts/bind2codec-bit-layout.md }
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
---

# 64-Bit Absorbed-State rANS Replacing 40-Limb FracCodec

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Replacing 40-limb FracCodec in Bind2Codec with 64-bit absorbed-state rANS (B=2^32, L_0=2^24) cuts -150 to -280 B and frees ~52,000+ verify cycles — now potentially doubly valuable if portable onto S = 2,754 B verify to fund even deeper Verify loop rolling.

## Test Protocol & Proof Obligation

- **Test:** Python exhaustive bijection + overflow check followed by RV64IM sign/verify round-trip and Lean Bind2Codec.encode_decode isomorphism.
- **Obligation:** Re-prove Bind2Codec encode/decode canonical bijection over absorbed suffix and stay <= C = 200 * S.

## Stop Criteria

Stop if rANS decoder + canonical check exceeds FracCodec verify cycles on S = 2,754.
