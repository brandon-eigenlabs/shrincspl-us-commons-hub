---
id: bind2codec-bit-layout
title: "Bind2Codec 22,040-Bit Bijective Packing and smallRad"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ren2026bgscc, duda2009ans, duda2013ans]
submissions: [51500e80, 6d5b009a]
relations:
  - { rel: depends-on, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: leads/absorbed-state-64bit-rans.md }
---

# Bind2Codec 22,040-Bit Bijective Packing and smallRad

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Canonical non-malleable bijection (`Bind2Codec.encode_decode`) packing `15,960` low chain/merkle bits, `4,112` `STREAM_BITS`, `4` gap salt bits, `420` `auth0Rem` (`4x105b`), `80` `authTopRem`, `88` salt bits, `128` `mid` bits, and `1,248`-bit (`156 B`) `smallRad` (`log2 prod = 1247.993704` bits) via 40-limb `FracCodec`.

## Anchored Citations & Submissions

- **Primary Citations:** [`ren2026bgscc`](../papers/ren2026bgscc.md), [`duda2009ans`](../papers/duda2009ans.md), [`duda2013ans`](../papers/duda2013ans.md)
- **Anchored Submissions:** [`51500e80`](../submissions/51500e80.md), [`6d5b009a`](../submissions/6d5b009a.md)
