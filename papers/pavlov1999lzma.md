---
id: pavlov1999lzma
title: "LZMA SDK (Lempel-Ziv-Markov Chain Algorithm and Binary Range Coder)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [pavlov1999lzma]
relations:
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# LZMA SDK (Lempel-Ziv-Markov Chain Algorithm and Binary Range Coder)

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Igor Pavlov (1999)
- **Venue:** 7-Zip Software Specification (Public Domain)
- **URL:** `https://www.7-zip.org/sdk.html`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `LZMA SDK range coder` -- 11-bit shift=4 EMA adaptive range coder model adapted in RvExactRange / CtxRC-v5.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

While generic lzma -9 loses >1,100 B vs ordOnly Huffman+LZ (3,144 vs 2,043 B on KgVm; 4,424 vs 3,091 B on SgVm) and LZMA on 4,341 signer slots in #933 measured 8,453 B vs 6,775 B, LZMA's binary range coder (11-bit prob, shift=4 EMA update) directly powers CtxRC-v5 / RcDec (11,681-11,769 B clean; 10,597 B compacted) with range=1 auto-renorm eliminating 11w of RC_INIT.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
