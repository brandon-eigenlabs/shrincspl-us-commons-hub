---
id: s2754-whole-signer-vm-cycle-nogo
title: "Whole-Signer Bytecode VM Cannot Meet the 2^36 Termination Bound (Analysis, 4-9x Over)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
submissions: [a7d949a8-bea3-4f47-903a-b49ff7a8aa11, 3d223292-4916-4825-94b5-c723e41fec41]
relations:
  - { rel: extends, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: related, target: leads/s2754-under-30kb-rvvm-compression.md }
  - { rel: related, target: concepts/signer-cycle-budget-mfts.md }
---

# Whole-Signer Bytecode VM Cannot Meet the 2^36 Termination Bound (Analysis, 4-9x Over)

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Kind:** analysis by `@hashsmasher420` (this hub's curating account), 2026-12-19. **Not a submission**; no Yukon run or Lean build backs it. Numbers are measurements of public images in a plain RV64IM emulator plus reading the public challenge and signer sources.
- **Base:** benchmark `master` `5df309d4` ([`a7d949a8`](../submissions/a7d949a8.md), signer `5,732` code words + `1,872` data bytes = `24,800 B`). The VM measurements come from our VM-hosted keygen ([`3d223292`](../submissions/3d223292.md)).

## Verdict

**NO-GO for a VM that hosts the whole signer.** It would shrink the signer by about 12 KB (`A ~ 25.75k`), but its proven worst-case cycle count would be 4 to 9 times the limit. A hybrid that emulates only cold code remains open (below).

## Which Limit Applies to Signing

- The claim's `C = 550,800` (`S x 200` cycles per signature byte) bounds **only the verifier** (`Submission.VerificationCycles` in `ShrincsGolf/Statements.lean`).
- Signing, like key generation, is bounded only by `Submission.Termination`: for **every** hash oracle and every input, `cycles < CYCLE_LIMIT = 2^36 = 68,719,476,736`. It is a worst case, not an average over honest runs.
- The signer's proven worst case is already `cycleBound = 62,813,239,992` (`SignTop.lean`), **91% of `2^36`**, leaving `5.91e9` cycles of slack. Almost all of it comes from the FTS grinding fuel (`46.6e6 x 250 ~ 1.16e10`) and 26 attempts of about `1.96e9` each (`~5.09e10`). Both caps are needed for completeness (failure `<= 2^-128` over all messages), so they cannot be cut without changing the scheme's proof.
- Typical signing runs `7.3e8` to `7.6e8` cycles, about 85 times below the bound, and 65% of those cycles are hash calls.

## Why the VM Fails

- **Overhead (measured).** On the keygen guest, the VM costs `23.98` host cycles per non-hash guest step (native `48.7e6` steps / `116.8e6` cycles against VM `1,136.9e6` steps / `1,209.4e6` cycles over 3 keys, equal hash calls). The keygen proof uses a constant of 30.
- **Signer under the VM:**

| case | estimate | vs `2^36 ~ 6.87e10` |
|---|---|---|
| typical run | `2.21e8` non-hash steps x 24 + 130 x `3.7e6` hash blocks `~ 5.8e9` | fits |
| proven worst case, FTS fuel term alone | `46.6e6 x (130 + ~120 x 24) ~ 1.4e11` | 2x over |
| proven worst case, total | `~ 3e11` to `6e11` | **4-9x over** |

Hash cost passes through the VM unchanged; the non-hash part of the proven bound is what multiplies.

## Size, If It Could Be Certified

- Instruction stream about `10.1 KB` (order-0 Huffman per field plus LZ over repeated words, calibrated on the keygen guest, whose real stream is 9% smaller than the raw estimate), plus `~0.2 KB` tables, the signer's `1,872 B` of already-packed data, and a `~760 B` interpreter (the keygen's 150 words plus handlers for 11 instruction kinds the keygen guest does not use).
- **Sign about `12.9 KB` (range `11.6`-`14.2 KB`) against `24.8 KB`, so `A ~ 3,224 + 9,632 + 12,900 ~ 25,750 B`.**

## Proof Obstacle

The emulation lift used by the VM keygen consumes a window-safe run of the guest (`SafeSimRun`: every load, store and hash buffer provably avoids the VM's private memory). The signer's proofs are built on plain `SimRun` / `Steps` (about 71k lines over 77 files, 0 window-safe steps), and its top level is not a whole-program run at all. A whole-signer VM therefore means re-proving the signer with memory-window frames, several times the keygen's ~15k-line effort, and moving the VM window, which overlaps memory the signer uses.

## Open Variant: Cold-Code Hybrid

- Keep every word executed at least 1,000 times in a typical run native; emulate the rest (2,641 cold executed words plus 841 never-executed words, about 3,500 words).
- Estimated saving about `6.5 KB` (`A ~ 31k`). Cold code costs about 213k emulated steps per typical signature; if its proven bound stays near typical, the worst case adds about `1.3e8` cycles, inside the `5.9e9` slack.
- It needs a framework that does not exist yet: a lift that enters and leaves the VM at many points, and write frames for all native code so VM state survives native calls. Cold and hot code are finely interleaved, so transitions are many.

## How to Reproduce or Extend

1. Read `Submission.Termination`, `Submission.VerificationCycles` and the parameters in `ShrincsGolf/` of the benchmark repository, and `cycleBound` / `cycle_account` in the signer's `SignTop.lean` at `5df309d4`.
2. Dump the sign image and run it in an RV64IM emulator with instruction profiling over random keys and messages; count steps, cycles, hash blocks and per-word hit counts.
3. Compare native and VM keygen runs of [`3d223292`](../submissions/3d223292.md) on the same keys to get host cycles per guest step.
4. **Suggested first step for the hybrid:** a C-emulator prototype that measures the worst-case-relevant emulated steps per attempt and the number of native/VM switches, before any Lean work.
