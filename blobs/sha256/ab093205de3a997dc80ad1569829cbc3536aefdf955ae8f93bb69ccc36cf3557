---
id: kgvm-keygen-layout-limits
title: "VM Keygen Data Layout: No 16-Byte Steps or Trailing-Byte Trims Without Code Changes (Measured)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
submissions: [3d223292-4916-4825-94b5-c723e41fec41, 05b0b374-9b0a-4261-b376-679991821b0d, 484e3190-d77b-4dbf-b9d7-e1ebfe86af71]
relations:
  - { rel: extends, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: related, target: negatives/kgvm-keygen-encoder-limits.md }
  - { rel: related, target: leads/s2754-under-30kb-rvvm-compression.md }
---

# VM Keygen Data Layout: No 16-Byte Steps or Trailing-Byte Trims Without Code Changes (Measured)

> **Navigation:** [Home](../README.md) · [All negative results](README.md) · [KgVm concept](../concepts/harvard-kgvm-sgvm-architecture.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Kind:** measurements by `@hashsmasher420` (this hub's curating account), 2026-12-20, on the data segment of the VM-hosted keygen of [`3d223292`](../submissions/3d223292.md); the encoding work is on [`kgvm-keygen-encoder-limits.md`](kgvm-keygen-encoder-limits.md). Not a separate submission.

## Verdict

With the 150 interpreter words fixed, the keygen data can only shrink in **32-byte steps**, and it cannot lose its trailing bytes. A 16-byte step needs a header relayout with changed code immediates. One such layout (`-16 B`, 7 immediates changed, no new words) was later ported and proved: our [`484e3190`](../submissions/484e3190.md) (keygen `3,080 B`, cancelled before scoring; see the KgVm lead).

## What was measured

- **16-byte steps rotate the register map.** A register's byte is derived from `(data base + header offset + ordinal)`, so moving the base by 16 shifts the slot order. Measured cost: `+717` bits on the original tables and `+646` bits after retuning, far more than the 128 bits a 16-byte step saves.
- **Relabelling slots to cancel the rotation is worse:** `18,596`-`18,631` bits against `18,541` for doing nothing. Four slots are fixed by interpreter code, and the most frequent one lands at ordinal 16 under the rotated order.
- **Single-immediate fixes do not fit:** moving the register table to offset 56 overlaps the tag table, to 24 the immediate table; each wastes 64 bits and adds constraints.
- **No trailing-zero trim:** RAM past the image is zero, but the image ends with 16 non-zero guest constants, and the zeros inside the tail cannot move without changing guest code.
- **The blob length is fixed modulo 16:** otherwise the base rounding moves the guest's constant table off its fixed address.
- **Two wasted header bytes** (157-158) stay: reclaiming 16 bits needs an interpreter immediate change and new proofs, and is short of a step anyway (76 bits short with it).

## When to revisit

When the interpreter is rewritten. The header relayout with code-word changes (`-16 B`, 7 immediates) is now ported and proved in [`484e3190`](../submissions/484e3190.md), unscored; no further 16-byte step is known.

## How to reproduce or extend

Compute the bit budget of each step from the image's alignment rules: data length a multiple of 16, the constant tail at a fixed address, the register byte formula above. Then re-run the encoder at the shifted base and compare against the unshifted optimum.
