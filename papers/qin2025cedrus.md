---
id: qin2025cedrus
title: "Extending the SPHINCS+ Framework: Varying the Tree Heights and Chain Lengths"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [qin2025cedrus]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
---

# Extending the SPHINCS+ Framework: Varying the Tree Heights and Chain Lengths

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Zhen Qin, Siwei Sun, Fangyu Zheng (2025)
- **Venue:** IACR Cryptology ePrint Archive
- **EPRINT:** `2025/2236`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `ePrint 2025/2236 S3-4` -- CEDRUS inhomogeneous hypertree layer heights and alternating WOTS geometries.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced CEDRUS, varying hypertree heights and WOTS chain lengths across layers. Deployed at S = 2,755 B via inhomogeneous leaf counts htN = [512, 992, 512, 412], shallow/deep splits, and alternating WOTS shapes (21, 54, 440) / (22, 43, 399).

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
