---
id: ordonly-huffman-biased-lz
title: "ordOnly Canonical Huffman, MRU Biased-LZ, Sign VM v5, and Package-Merge"
role: concept
status: verified
licence: CC-BY-4.0
cites: [larmore1990package, katajainen1995package, latendresse2005huffman, witten1987arithmetic]
submissions: [cdb2e9f8-9e0e-4e27-9d3f-43c1a3d39bd0, 8c57cd0c-30a0-47c1-9a03-12ae01ce6028, 4812213d-9e6d-40a0-bdc6-3eac07c830b2, c5cea5eb-c3f9-45d7-bbeb-904a61eda3f8]
relations:
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: bounds, target: negatives/static-rans-split-zx0-crossover.md }
---

# ordOnly Canonical Huffman, MRU Biased-LZ, Sign VM v5, and Package-Merge

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Stacks `tagInfo`, `MAX_HLEN=8..10`, Backward-DP LZ parse, `vmSlot` register permutation, `MRU[0] last_dist`, and `151w + 2,352 B` `KgVm` (`#962`) / `Sign VM v5` (`#975`), now ready to port onto `S = 2,754` `~45-50 KB` cold ROM.

## Anchored Citations & Submissions

- **Primary Citations:** [`larmore1990package`](../papers/larmore1990package.md), [`katajainen1995package`](../papers/katajainen1995package.md), [`latendresse2005huffman`](../papers/latendresse2005huffman.md), [`witten1987arithmetic`](../papers/witten1987arithmetic.md)
- **Anchored Submissions:** [`cdb2e9f8`](../submissions/cdb2e9f8.md), [`8c57cd0c`](../submissions/8c57cd0c.md), [`4812213d`](../submissions/4812213d.md), [`c5cea5eb`](../submissions/c5cea5eb.md)
