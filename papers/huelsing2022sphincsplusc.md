---
id: huelsing2022sphincsplusc
title: "SPHINCS+C: Compressing SPHINCS+ With (Almost) No Cost"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [huelsing2022sphincsplusc]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: cites, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# SPHINCS+C: Compressing SPHINCS+ With (Almost) No Cost

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Andreas Hülsing, Mikhail Kudinov, Eyal Ronen, Eylon Yogev (2022)
- **Venue:** 2023 IEEE Symposium on Security and Privacy (SP) (IACR ePrint 2022/778)
- **EPRINT:** `2022/778`
- **Transfer Status in `shrincspl-us`:** `surpassed`
- **Pinned Locator:** `ePrint 2022/778 S3-5` -- SPHINCS+C compressed signatures via WOTS+C grinding (surpassed at S=2,755 by htMaxCtr=1).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Introduced WOTS+C (grinding a signing counter to enforce fixed digit sum and zero-tail elimination) and FORS+C. First deployed at S = 4,874 B (f1281391) and later surpassed at S = 2,760..2,755 B (36e957eb through 6d5b009a) by zero-sent-counter hypertree grinding (htMaxCtr = 1) where lower-tree mTop top pairs replace explicit wire counters.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `surpassed`.
