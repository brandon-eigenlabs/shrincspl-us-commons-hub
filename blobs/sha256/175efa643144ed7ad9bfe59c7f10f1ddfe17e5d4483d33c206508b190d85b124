---
id: harvard-kgvm-sgvm-architecture
title: "Harvard KgVm, Hybrid SgVm, Boot Synthesizers & Native vs. RvVm Gap"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ernst1997code, massalin1987superoptimizer, demoura2021lean4]
submissions: [8c57cd0c, d06f160d, c39279f6, 3ea77afc, fa51ca0b, 07411cb7, 3d223292]
relations:
  - { rel: related, target: negatives/s2754-whole-signer-vm-cycle-nogo.md }
  - { rel: depends-on, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: motivates, target: leads/s2754-under-30kb-rvvm-compression.md }
---

# Harvard KgVm, Hybrid SgVm, Boot Synthesizers & Native vs. RvVm Gap

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Claim & Parameters

Our promoted `#979` (`159,068 B`) + `#981..#993` replaced stored `.data` (`322 KB -> 9.49 KB`) with boot generators (`NttGen`, `DP`, `FoldGen`, LZ/RLE) and Verify/Sign loops (`59,124 B` master `#993`, `55,001 B` `#1000`). Yet `S = 2,754` STILL executes `~45-50 KB` of uncompressed native RV64IM ROM (`12,409w` in `#993`) — deploying `RvVm` bytecode interpretation targets `A < 30,000 B`.

## Anchored Citations & Submissions

- **Primary Citations:** [`ernst1997code`](../papers/ernst1997code.md), [`massalin1987superoptimizer`](../papers/massalin1987superoptimizer.md), [`demoura2021lean4`](../papers/demoura2021lean4.md)
- **Anchored Submissions:** [`8c57cd0c`](../submissions/8c57cd0c.md), [`d06f160d`](../submissions/d06f160d.md), [`c39279f6`](../submissions/c39279f6.md), [`3ea77afc`](../submissions/3ea77afc.md), [`fa51ca0b`](../submissions/fa51ca0b.md), [`07411cb7`](../submissions/07411cb7.md), [`3d223292`](../submissions/3d223292.md)

## Edition 009: First Realization (VM-Hosted Keygen, `3d223292`)

Our `#1048` ([`3d223292`](../submissions/3d223292.md), validating at capture, claimed `A = 39,576 B`) is the first `S = 2,754 B` entry that interprets any of its three programs. It replaces only the key generator, the program with the loosest cycle limit (`ProgOkP` only needs fewer than `2^36` cycles):

- **Image:** a `150`-word RV64IM boot/interpreter plus a `2,624`-byte packed guest = **`3,224 B`**, against `7,305 B` native on its base `ec279080` (`-4,081 B`). The lead's estimate was `~4.1 KB` (`7,337 -> ~3,200 B`).
- **Boot:** Huffman/LZ-decodes `1,210` guest micro-ops (one 64-bit micro-op per guest instruction) into RAM and sets up the guest registers and stack.
- **Emulate:** a fetch/decode/execute loop runs a native RV64IM keygen written for this format, at most `24` host steps per guest step. Measured about `1.2e9` cycles against `9.4e7` native; the proved bound is about `3.23e10 < 2^36 ~ 6.87e10`.
- **Proof:** Lean covers the boot decoder (checkpoints by `decide`), a generic lift from a safe native guest run to an emulated host run, and every guest segment, including the multi-target search driver (about 9k lines). The final theorem `S54Kg.keygen_ok` has no hypotheses; axioms `propext`, `Classical.choice`, `Quot.sound`.
- **Lesson:** the proof found a real guest bug that emulator parity tests missed. A jump in the search driver landed one instruction early, on a reload through a capacity pointer that is usually not 4-aligned. The test emulator did not check load alignment and random keys never reached that path. The fix was one code word and one byte of the packed blob.
- **Cost of fitting:** the submission tree was already at `1,000 / 1,000` entries. The entry merged the 17 keygen modules into 3 files and pruned 3,648 declarations outside the dependency cone of the challenge theorems, ending at `32.8 MB`.
- **Composability:** the keygen does not depend on the signer or verifier, so it moves onto newer masters unchanged: about `37,656 B` on `5df309d4` (rebase in progress at capture) and `37,460 B` on current `master` `1bf5d1eb`.
- **Signer limit (edition 010):** the same VM cannot host the whole signer. Signing is bounded only by `cycles < 2^36`, the signer's proven worst case is already 91% of it, and the ~24x VM overhead would put it 4-9x over; only a cold-code hybrid remains open. See [`negatives/s2754-whole-signer-vm-cycle-nogo.md`](../negatives/s2754-whole-signer-vm-cycle-nogo.md).
