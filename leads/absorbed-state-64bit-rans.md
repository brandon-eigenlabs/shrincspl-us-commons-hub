---
id: absorbed-state-64bit-rans
title: "64-Bit Absorbed-State rANS Replacing 40-Limb FracCodec"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [duda2009ans, duda2013ans]
submissions: [6d5b009a-9613-4423-a012-04b2e3189fa8, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9]
relations:
  - { rel: motivates, target: concepts/bind2codec-bit-layout.md }
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
---

# 64-Bit Absorbed-State rANS Replacing 40-Limb FracCodec

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Replacing 40-limb FracCodec / mixed-radix long-division suffix unpacking in Verify (`15,880 B` in `#1000`) with 64-bit absorbed-state rANS (B=2^32, L_0=2^24) could trim remaining Verify suffix code and free verify cycles to fund deeper Verify compression on S = 2,754 B.

## Test Protocol & Proof Obligation

- **Test:** Python exhaustive bijection + overflow check followed by RV64IM sign/verify round-trip and Lean Bind2Codec.encode_decode isomorphism.
- **Obligation:** Re-prove canonical suffix bijection and keep C <= 200 * S.

## Stop Criteria

Stop if rANS decoder + canonical check exceeds looped suffix-unpack cycles on S = 2,754.
