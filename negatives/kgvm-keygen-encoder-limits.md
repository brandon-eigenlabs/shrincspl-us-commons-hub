---
id: kgvm-keygen-encoder-limits
title: "VM Keygen Guest Encoding: Encoder Changes Alone Stop 92 Bits Short of the Next 32-Byte Step (Measured)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [larmore1990package, ernst1997code]
submissions: [3d223292-4916-4825-94b5-c723e41fec41, 05b0b374-9b0a-4261-b376-679991821b0d, f43c60f9-3191-461b-bfd9-99530d77d9fc, 484e3190-d77b-4dbf-b9d7-e1ebfe86af71]
relations:
  - { rel: extends, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: related, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: related, target: negatives/kgvm-keygen-layout-limits.md }
  - { rel: related, target: leads/s2754-under-30kb-rvvm-compression.md }
---

# VM Keygen Guest Encoding: Encoder Changes Alone Stop 92 Bits Short of the Next 32-Byte Step (Measured)

> **Navigation:** [Home](../README.md) · [All negative results](README.md) · [KgVm concept](../concepts/harvard-kgvm-sgvm-architecture.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Kind:** measurements by `@hashsmasher420` (this hub's curating account), 2026-12-20, on the packed guest program of the VM-hosted keygen of [`3d223292`](../submissions/3d223292.md) (150-word interpreter, 1,210 micro-ops). Bit-exact re-encodings, decoded by an independent copy of the Lean decoder; the 3,096-byte result was built and proved in Lean and submitted as [`05b0b374`](../submissions/05b0b374.md), whose CI run failed for an infrastructure reason (no verdict). The measurements beyond it (`17,892` bits) were later combined with the header relayout of the layout page in [`484e3190`](../submissions/484e3190.md) (`3,080 B`), which was cancelled before scoring.
- **Scope:** the guest's *encoding* (Huffman tables, LZ tags, parse) with the interpreter and decoder format fixed. Layout limits (where the data sits) are on [`kgvm-keygen-layout-limits.md`](kgvm-keygen-layout-limits.md).

## Verdict

Encoder work on this format is close to exhausted. From the `3,224 B` image (`19,074` stream bits) the encoder reached `3,096 B` (`18,048` bits, `-128 B`), and a further search with every operand freedom the proofs allow reached `17,892` bits. The next whole saving is a 32-byte step, which needs `<= 17,800` bits: **92 bits short**, with the search at a local optimum.

## What was measured

| Change, interpreter and format fixed | Bits | Result |
|---|---:|---|
| Optimal LZ/literal parse (dynamic programming), same tables | -55 | the old parse was already near-optimal |
| Retuned tag, register and immediate code lengths | -281 | worked |
| Redesigned 57-tag set (greedy add/delete/replace) | -690 | worked: 19,074 -> 18,048 bits, `3,096 B` |
| Commutative ALU operand swaps (add, or, and, mul, mulhu) | -108 | worked (an independent entry, [`f43c60f9`](../submissions/f43c60f9.md), used swaps and table tuning for `-64 B`) |
| R-type immediates treated as free | -11 | worked |
| Single-flip search over operand orders beyond the parse's fixed point | 0 | dead end |
| Swapping eq/ne branch operands (would need a matcher change) | 0 | dead end |
| A length-1 immediate code (possible after a relayout) | 0 | unused by the optimiser |
| Register-order constraint (codes must be non-decreasing in ordinal) | 76 total | nothing left to gain there |
| Greedy tag search, top-60 replacement, restarts | stops at 17,892 | local optimum; 92 bits short of `<= 17,800` |

Register-ordinal aliasing (ordinals that wrap past 32) cannot help: code lengths are non-decreasing in ordinal, so an alias always gets a code at least as long. LZ tags with a bias on `rs2` need the copy length to fit the shift field (length 2 with `rs2+1` is impossible), which cost about 90 bits in early search states until candidates were filtered for feasibility.

## When to revisit

When the interpreter or the decoder format may change: a new tag kind, a wider immediate table (capped at 17 symbols, 24 bytes in the Lean table), or a code-word edit. Each needs new proofs of the decoder and the lift; the encoder alone has no 32-byte step left.

## How to reproduce or extend

1. Dump `vmKgData` and the 1,210-entry micro-op list from the keygen image of [`3d223292`](../submissions/3d223292.md) (or [`17c37826`](../submissions/17c37826.md), which carries the same keygen).
2. Re-implement the decoder from the Lean definitions, including every failure case, and check that it reproduces the micro-op list before trusting any bit count.
3. Search tags and tables against the bit thresholds of the layout: a saving counts only in 32-byte steps (see [`kgvm-keygen-layout-limits.md`](kgvm-keygen-layout-limits.md)).
