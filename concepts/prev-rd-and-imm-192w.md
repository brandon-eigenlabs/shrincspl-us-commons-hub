---
id: prev-rd-and-imm-192w
title: "Zero-Cache prev_rd Shortcut and 192 - w Immediate Decoding"
role: concept
status: verified
licence: CC-BY-4.0
cites: [fraser1999automatic, ernst1997code]
submissions: [af0327b7, 8c57cd0c, d28afac2]
relations:
  - { rel: extends, target: concepts/ordonly-huffman-biased-lz.md }
---

# Zero-Cache prev_rd Shortcut and 192 - w Immediate Decoding

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Reads unpacked `prev_rd` in 1 instruction (`lbu x14, -7(x8)`) where `rs2 == prev_rd` hits `38-39%`, `#942` supplies `sll`/`sra` shifts via `192 - w`, and `#970` applies inverted `sym = 256 - w` width encoding + bottom-tested unpacker to `KgVm` (`-8 B`).

## Anchored Citations & Submissions

- **Primary Citations:** [`fraser1999automatic`](../papers/fraser1999automatic.md), [`ernst1997code`](../papers/ernst1997code.md)
- **Anchored Submissions:** [`af0327b7`](../submissions/af0327b7.md), [`8c57cd0c`](../submissions/8c57cd0c.md), [`d28afac2`](../submissions/d28afac2.md)
