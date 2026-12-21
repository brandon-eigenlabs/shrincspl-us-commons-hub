---
id: harvard-kgvm-sgvm-architecture
title: "Harvard KgVm, Hybrid SgVm, Boot Synthesizers & Native vs. RvVm Gap"
role: concept
status: verified
licence: CC-BY-4.0
cites: [ernst1997code, massalin1987superoptimizer, demoura2021lean4]
submissions: [8c57cd0c, d06f160d, c39279f6, 3ea77afc, fa51ca0b, 07411cb7, 3d223292, e4c66d28, f43c60f9, 17c37826, 05b0b374, 75d84d9b, 4c6cac16, 484e3190, 304c8fa6, 89350212, 9801fd29]
relations:
  - { rel: related, target: negatives/kgvm-keygen-encoder-limits.md }
  - { rel: related, target: negatives/kgvm-keygen-layout-limits.md }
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
- **Adoption (edition 011):** the VM keygen was promoted in `3d223292` on 2026-12-20 and is in every promoted entry since: [`e4c66d28`](../submissions/e4c66d28.md) (`37,416 B`), [`f43c60f9`](../submissions/f43c60f9.md) (`35,768 B`, guest recompressed to `3,160 B` by operand swaps and table tuning) and [`17c37826`](../submissions/17c37826.md) (`35,304 B`), [`75d84d9b`](../submissions/75d84d9b.md) (`34,776 B`) and [`4c6cac16`](../submissions/4c6cac16.md) (`34,356 B`, master at the edition-011 capture, guest re-encoded to `3,096 B`). Each kept the 150 interpreter words and the proofs; only the guest data changed, where it changed at all.
- **Guest encoding limits (edition 011):** our re-encoding reached `3,096 B` ([`05b0b374`](../submissions/05b0b374.md), no CI verdict) and the same encoding is in `b84da8fc` and `ce510028`. Without interpreter changes the encoder stops 92 bits short of the next 32-byte step ([`negatives/kgvm-keygen-encoder-limits.md`](../negatives/kgvm-keygen-encoder-limits.md)), and the data cannot shrink in 16-byte steps without code changes ([`negatives/kgvm-keygen-layout-limits.md`](../negatives/kgvm-keygen-layout-limits.md)). `4c6cac16` (promoted) carries a `3,096 B` re-encoding made with its submitter's own encoder.
- **Unscored `3,080 B` encoding (edition 011):** our [`484e3190`](../submissions/484e3190.md) ported the header relayout (seven interpreter immediates changed, 150 words kept, decoder and boot proofs redone) on top of operand swaps and a re-searched tag set: `3,080 B`, built and proved on `75d84d9b` (`A = 34,632 B`). It was cancelled before scoring because `4c6cac16` was promoted first at a smaller `A`; the encoding is available for reuse (on `4c6cac16` about `34,340 B`).
- **Adoption (edition 012):** the three promotions of 2026-12-21, [`304c8fa6`](../submissions/304c8fa6.md) (`34,116 B`), [`89350212`](../submissions/89350212.md) (`33,768 B`) and [`9801fd29`](../submissions/9801fd29.md) (`33,688 B`, master at capture), changed only the signer and carry the VM keygen byte for byte with the `3,096 B` guest; so do the three entries open at capture (`6039b7fc`, `01563469`, `c3f66ee8`). The keygen is `3,096 B` of `33,688 B`, about 9%. The unscored `3,080 B` encoding would take `16 B` more off any of them.
