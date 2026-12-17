---
id: latendresse2005huffman
title: "Generation of Fast Interpreters for Huffman Compressed Bytecode"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [latendresse2005huffman]
relations:
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: cites, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: cites, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: cites, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Generation of Fast Interpreters for Huffman Compressed Bytecode

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Mario Latendresse, Marc Feeley (2005)
- **Venue:** Science of Computer Programming, vol. 57, no. 3, pp. 295-317
- **DOI:** `10.1016/j.scico.2004.08.004`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `Sci. Comput. Prog. 2005 S3` -- Canonical Huffman bytecode table lookup without branch trees.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Demonstrated canonical Huffman coding of virtual-machine opcodes and custom operand fields for tiny-footprint bytecode systems. Closely mirrored by shrincspl-us's ordOnly canonical Huffman + unified tagInfo unpacker (84w KgVm / 94w SgVm), where symbol identity is encoded free via tagInfo order and vmSlot permutation.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
