---
id: huelsing2013wotsplus
title: "W-OTS+ - Shorter Signatures for Hash-Based Signature Schemes"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [huelsing2013wotsplus]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
---

# W-OTS+ - Shorter Signatures for Hash-Based Signature Schemes

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Andreas Hülsing (2013)
- **Venue:** Progress in Cryptology - AFRICACRYPT 2013, LNCS vol. 7979, pp. 173-188
- **EPRINT:** `2017/938`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `Section 3-4` -- WOTS+ randomizable chain masks without collision-resistant hashes.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced domain-separated / tweaked chaining iterations (W-OTS+) eliminating collision-resistance requirements in favor of second-preimage resistance. Deployed via 64-byte single-block domain-tagged ROM chains across every shrincspl-us frontier submission.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
