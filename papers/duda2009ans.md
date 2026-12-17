---
id: duda2009ans
title: "Asymmetric Numeral Systems"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [duda2009ans]
relations:
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Asymmetric Numeral Systems

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Jarek Duda (2009)
- **Venue:** arXiv preprint
- **ARXIV:** `0902.0271`
- **Transfer Status in `shrincspl-us`:** `positive-lead`
- **Pinned Locator:** `Section II-III` -- Asymmetric Numeral Systems streaming renormalization foundations.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Foundational formulation of Asymmetric Numeral Systems (ANS) generalizing mixed-radix positional coding. Forms the theoretical basis for Wave-2 absorbed-state 64-bit rANS targeting the 185-radix smallRad suffix (0.0063-bit wire slack).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `positive-lead`.
