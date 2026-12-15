---
id: matched-sparse-trees
title: "Matched Sparse Trees (mBits) and Single-Hash 7b-Nonce Leaves"
role: concept
status: verified
licence: CC-BY-4.0
cites: [aumasson2017gravity, bernstein2015sphincs, ren2026bgscc]
submissions: [746a44d7, 51500e80, 6d5b009a]
relations:
  - { rel: depends-on, target: concepts/s2755-saturation-bounds.md }
---

# Matched Sparse Trees (mBits) and Single-Hash 7b-Nonce Leaves

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Sibling hashes are mined during keygen/signing to agree on low `mBits` prefixes (`mBitTip 4 = 8`), omitting matching bits into `STREAM_BITS = 4,112`. Dropping `dblN` to `[0,0,0,0]` (`S=2,755`) packs 5-bit nonces directly into the step field.

## Anchored Citations & Submissions

- **Primary Citations:** [`aumasson2017gravity`](../papers/aumasson2017gravity.md), [`bernstein2015sphincs`](../papers/bernstein2015sphincs.md), [`ren2026bgscc`](../papers/ren2026bgscc.md)
- **Anchored Submissions:** [`746a44d7`](../submissions/746a44d7.md), [`51500e80`](../submissions/51500e80.md), [`6d5b009a`](../submissions/6d5b009a.md)
