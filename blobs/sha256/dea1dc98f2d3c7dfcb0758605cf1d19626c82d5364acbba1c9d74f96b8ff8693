---
id: duda2013ans
title: "Asymmetric Numeral Systems: Entropy Coding Combining Speed of Huffman Coding with Compression Rate of Arithmetic Coding"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [duda2013ans]
relations:
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Asymmetric Numeral Systems: Entropy Coding Combining Speed of Huffman Coding with Compression Rate of Arithmetic Coding

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Jarek Duda (2013)
- **Venue:** arXiv preprint
- **ARXIV:** `1311.2540`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `Section 2-3 (64-bit rANS)` -- Streaming rANS state transitions supporting initial-state payload absorption (B=2^32, L_0=2^24).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Detailed range ANS (rANS) renormalization invariants and initial-state payload absorption. In shrincspl-us, absorbed-state 64-bit rANS (B = 2^32, L_0 = 2^24, absorbing 32 bits of mid) is a verified canonical bijection with < 0.002-bit loss that can replace 40-limb FracCodec (2,040 B) for -150..280 B and -52,000 verify cycles; conversely, static rANS on VM bytecode loses +88..279 B due to frequency-table overhead, and rANS on mtPacked loses net bytes because step masks sit within 0.35..2.25 B of entropy on r0/r1/r14.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
