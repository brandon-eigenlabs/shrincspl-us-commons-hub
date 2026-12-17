---
id: kudinov2021wotsplus
title: "Security Analysis of the W-OTS+ Signature Scheme: Updating Security Bounds"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [kudinov2021wotsplus]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
---

# Security Analysis of the W-OTS+ Signature Scheme: Updating Security Bounds

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Mikhail A. Kudinov, Evgeniy O. Kiktenko, Aleksey K. Fedorov (2021)
- **Venue:** Matematicheskie Voprosy Kriptografii, vol. 12, no. 4, pp. 129-145
- **ARXIV:** `2002.07420`
- **Transfer Status in `shrincspl-us`:** `foundational`
- **Pinned Locator:** `Section 3` -- Improved WOTS+ chain-tweak security analysis.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Identified a subtle flaw in early W-OTS+ / SPHINCS+ tight security bounds and established exact multi-target chain-preimage accounting, motivating the mechanized formal ROM security proofs (J8/J9 per-query survival bills) required by shrincspl-us.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `foundational`.
