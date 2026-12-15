---
id: prev-rd-and-imm-192w
title: "Zero-Cache prev_rd Shortcut and 192 - w Immediate Decoding"
role: concept
status: verified
licence: CC-BY-4.0
cites: [fraser1999automatic, ernst1997code]
submissions: [af0327b7, 8c57cd0c]
relations:
  - { rel: extends, target: concepts/ordonly-huffman-biased-lz.md }
---

# Zero-Cache prev_rd Shortcut and 192 - w Immediate Decoding

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Reads unpacked `prev_rd` in 1 instruction (`lbu x14, -7(x8)`) where `rs2 == prev_rd` hits `38-39%` (`-5.8 to -18 B` without MTF RAM state), while `#942`'s `192 - w` (`-64 - w` signed) raw-width immediate encoding supplies the `sll`/`sra` shift in `a0` directly (`-4 B` `SgVm`).

## Anchored Citations & Submissions

- **Primary Citations:** [`fraser1999automatic`](../papers/fraser1999automatic.md), [`ernst1997code`](../papers/ernst1997code.md)
- **Anchored Submissions:** [`af0327b7`](../submissions/af0327b7.md), [`8c57cd0c`](../submissions/8c57cd0c.md)
