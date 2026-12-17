---
id: christensen2013shrinkler
title: "Shrinkler: Executable Compressor for Amiga (Adaptive Binary Range Coder)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [christensen2013shrinkler]
relations:
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Shrinkler: Executable Compressor for Amiga (Adaptive Binary Range Coder)

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Aske Simon Christensen (2013)
- **Venue:** GitHub repository (demoscene size-coding executable packer)
- **URL:** `https://github.com/askeksa/Shrinkler`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `Shrinkler decoder spec` -- Zero-initialized signed-delta binary range coder tricks adapted in CtxRC-v5.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Demoscene executable packer coupling LZ77 parsing with a parity-context adaptive binary range coder. Pure lane-aligned Shrinkler on raw 8-byte uops loses +1,187..+1,492 B, but Shrinkler's zero-initialized signed delta probabilities and range=1 while-renorm tricks enable RvExactRange (121-127w) and CtxRC-v5 / RcDec (278-297w, saving -1,104 B on Config A-RC vs Huffman-9 Config A).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
