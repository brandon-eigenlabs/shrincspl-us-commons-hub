---
id: lekatsas1999samc
title: "SAMC: A Code Compression Algorithm for Embedded Processors"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [lekatsas1999samc]
relations:
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# SAMC: A Code Compression Algorithm for Embedded Processors

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Haralampos Lekatsas, Wayne H. Wolf (1999)
- **Venue:** IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems, vol. 18, no. 12, pp. 1689-1701
- **DOI:** `10.1109/43.811317`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `IEEE TCAD '99 S3-4` -- SAMC semi-adaptive Markov context arithmetic coding (basis for CtxRC-v5).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced SAMC, combining Markov context modeling with adaptive binary arithmetic coding for embedded instruction compression. Directly informs shrincspl-us's adaptive context-modeled range coder CtxRC-v5 / RcDec (278-297w, 1.816 B/uop on 4,238 HEAD signer uops) above the N* ~ 2,200-2,400 uop crossover.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
