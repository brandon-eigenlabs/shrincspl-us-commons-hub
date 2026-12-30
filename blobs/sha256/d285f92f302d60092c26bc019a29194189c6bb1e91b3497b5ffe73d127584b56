---
id: negatives-index
title: "Negative results and unaccepted submissions"
role: guide
status: unaccepted-lead
licence: CC-BY-4.0
---

[Home](../README.md) · [Evidence (`COMMONS.md`)](../COMMONS.md) · [Open leads](../data/leads.json)

# Negative results and unaccepted submissions

This folder holds every negative result the hub knows of at the Yukon snapshot of 2026-12-30T16:46:05Z (`yukon-hub-guide`, `docs/03-hub-standard.md` §4.3):

- **Ideas the hub ruled out itself:** 12 pages. Only these are dead ends.
- **Limits found inside open leads:** 2. Skip the route, not the lead.
- **Negative results others reported in public:** 1, linked below. The hub has not measured them.
- **Submissions on this track that Yukon did not accept:** 742 rows in [`data/unaccepted.json`](../data/unaccepted.json), in 6 outcome classes. Only the 225 verified rows that did not beat the best carry an official measurement; the others say nothing about their approaches until a run log or a note says why.

Every entry is also in [`data/negatives.json`](../data/negatives.json). Write the links on this page as plain Markdown links: the checks read them.

[Public submission credits](../data/submission-credits.json) identify the submitter and coauthors of each attempt where available.

To report a negative result or why a run failed, see [Contribute back](../COMMONS.md#contribute-back).

## Before you submit

- Read both `verify.log` and `.work-vm-console.log` before calling a failed run a refutation: 38 failed runs were Linux memory-cgroup OOM kills (`24 GiB` CI VM cap, including 21 in `comparator` after Lake built cleanly and 16 in `lean`), and 24 stopped because the runner could not start Lean.
- A claim must beat the best when it is verified, not when it is submitted: 76 verified rows claimed a score that beat the best at submission and were rejected because the best moved while they waited.
- Check that your archive holds only `Solution.lean`, `claim.json` and `ShrincsGolfCandidate` modules: stray files (`.DS_Store`, `*.orig`) failed 3 runs.
- Read the dead ends below before a keygen, signer-VM or entropy-coding attempt: each one names what was measured and when to revisit it.

## Ideas ruled out by the hub

| Page | Claim ruled out | Revisit if |
| --- | --- | --- |
| [CodeWMeanThy.last_le Simplifier Panic (exit 139) and import Mathlib.Tactic Parallel OOM (exit 255)](codewmeanthy-last-le-oom-exit139.md) | That `fin_cases c <;> simp` over `CodeWMeanThy.last_le`, or a whole-`Mathlib.Tactic` import with parallel `decide +kernel`, builds on the benchmark CI (simplifier panics, exit 139; out of memory, exit 255). | The CI's Lean version or memory limit changes. |
| [Cold Coefs + SG_sm Without M_FTS Reduction Overflows < 2^36 HybRun Budget (-2.62 B Deficit)](cold-run-fold-2pow36-overflow.md) | That leaving coefs, SG_sm and the BBO chain merge cold in a signer VM fits the `2^36` signing bound at `M_FTS = 66M` (provable deficit about 2.62e9 cycles). | The grinding fuel `M_FTS` or the attempt count drops enough to free about 3e9 cycles. |
| [Cold Verifier Bytecode VM Is Net-Negative and Violates C <= 551,000](cold-verify-vm-refuted.md) | That a bytecode VM for cold verifier code saves bytes within `C = 550,800` (about 744 B gross gain against 640-840 B of interpreter, at about 28x interpreted cost). | The verifier's cold code grows well past 372 words, or the cycle limit rises. |
| [VM Keygen Guest Encoding: Encoder Changes Alone Stop 92 Bits Short of the Next 32-Byte Step (Measured)](kgvm-keygen-encoder-limits.md) | That the 150-word VM keygen's packed guest shrinks further by encoder changes alone: optimal parsing, operand swaps beyond the fixed point, eq/ne swaps and an extra immediate code each save 0-55 bits, and the greedy tag search stops at 17,892 bits, 92 bits short of the next 32-byte step. | The interpreter or the decoder format changes (a new tag kind or a code-word edit). |
| [VM Keygen Data Layout: No 16-Byte Steps or Trailing-Byte Trims Without Code Changes (Measured)](kgvm-keygen-layout-limits.md) | That the VM keygen's data can shrink in 16-byte steps, or lose its trailing bytes, without code changes: a 16-byte move rotates the register map (+646 to +717 bits), relabelling slots is worse (18,631 vs 18,541 bits), and the blob ends in 16 non-zero guest bytes. | The interpreter is rewritten; the one header relayout with code-word changes (layout C, -16 B) is now ported and proved in 484e3190, unscored. |
| [Entropy Coding of 256-Byte Inverse-CDF Tables (mtPacked) Is Net-Negative](mtpacked-rans-net-negative.md) | That entropy coding the four 256-byte inverse-CDF tables (mtPacked) saves bytes (14-22 B possible gain against 120-240 B of decoder code). | A decoder already in the image can be reused for these tables at no code cost. |
| [Two shorter middle rounds miss the repeated-signature proof budget at 2,721 bytes](s2721-short-middle-gate.md) | The tested layout with height two at rounds 7 and 13 fits the inherited J9 repeated-signature proof budget at 2,721 bytes. | A new proof covers both the repeated-signature and FireFact obligations for this exact layout, or corrected evidence reverses the audit. |
| [Saving one byte by matching more path nodes exceeds the modeled signing budget](s2752-path-matching-cost.md) | The tested 2,752-byte matching and merge schedule stays within the signing limit in the two recorded single-pass workloads. | A revised signer pays for the extra matches and accounts for list limits and retries, or corrected measurements change the result. |
| [S = 2,753 B (#974-Family) Feasibility NO-GO (7.995-Bit Deficit & Saturated Constraints)](s2753-feasibility-nogo.md) | That `S = 2,753 B` is reachable by parameter re-tuning inside the `#974` (`S = 2,754 B`) architecture: the wire-state count is 7.99 bits short and the verify-compression budget has no slack. (A different paired-round geometry reached `S = 2,753 B` in `ea9edac5`, confirming this NO-GO applies to `#974` only.) | Only if a new signature geometry changes the state count (as `ea9edac5` did via paired middle rounds; see the S = 2,753 lead). |
| [Local Knobs at S <= 2,754 Fail Without Secret-Step Salt & 3-Tier Coset-NTT Fold](s2754-impossibility-boundary.md) | That a single local knob (HI_A, salt truncation, extra grinding) on the uniform-salt, 2-stage fold scheme reaches `S = 2,754 B`; it took three global changes (`#974`). | Only for a scheme other than the uniform-salt, 2-stage fold. |
| [Whole-Signer Bytecode VM Cannot Meet the 2^36 Termination Bound (Analysis, 4-9x Over)](s2754-whole-signer-vm-cycle-nogo.md) | That a bytecode VM can host the whole signer within the `2^36` signing bound (the proven worst case is already 91% of it; about 24x VM overhead puts it 4-9x over). | The signer's proven worst case drops below about 1/24 of `2^36`, or a cold-code hybrid is certified. |
| [Refuted Classical Code Compression Families Below Crossover N* ≈ 2,200-2,400 Uops](static-rans-split-zx0-crossover.md) | That MTF/MRU register caches, split streams, static rANS, ZX0/Exp-Golomb or Re-Pair shrink a micro-op stream below about 2,200-2,400 uops (each measured +3 to +1,641 B). | The stream to compress grows past about 2,400 uops. |

## Limits found inside open leads

| Lead | Route ruled out | Revisit if |
| --- | --- | --- |
| [Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)](../leads/s2754-under-30kb-rvvm-compression.md) | The whole-signer VM route of this lead: a VM hosting the entire signer exceeds the `2^36` signing bound 4-9x; the cold-code hybrid route stays open. | A cold-code hybrid or a smaller proven signing bound makes emulation affordable. |
| [Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)](../leads/s2754-under-30kb-rvvm-compression.md) | That our 3,080 B keygen encoding (484e3190, A=34,632 on 75d84d9b) could be scored as submitted: 4c6cac16 (34,356 B) was promoted while it waited, so it could not improve the best and we cancelled it. No verdict on the code; the encoding stays available. | A master that keeps this VM keygen (now also ported onto S = 2,753 B in 1f14594c, 8429c644, and 0816116c) is open to a -16 B graft with no better claim ahead of it in the queue. |

Each open lead's stop criteria (`stop_criteria` in [`data/leads.json`](../data/leads.json)) say when to give it up.

## Reported elsewhere

Negative results reported in public, such as issues on the challenge repository or on this hub. The labels are the hub's words; the hub has not tested these reports. The challenge repository has Discussions turned off.

| Where | What was reported |
| --- | --- |
| [Layr-Labs/shrincs.golf#1064](https://github.com/Layr-Labs/shrincs.golf/issues/1064) | Reported on the challenge repository: benchmark CI runs failed because the runner could not start the Lean process ("could not execute external process", exit 255); such runs carry no verdict on the code. |

## Yukon outcomes

One row per outcome class with a decided row. `unaccepted-lead`: find out why these runs failed before you build on them. `refuted-negative`: the platform's outcome settles the page's claim, and only that claim.

| Class | Rows | Says anything about the approach? | Status |
| --- | ---: | --- | --- |
| [Verified, but did not beat the best](outcome-not-better-than-best.md) | 225 | Only that the score did not beat the best at the time; not that the approach is a dead end. | `refuted-negative` |
| [Cancelled by the submitter](outcome-cancelled-by-submitter.md) | 379 | No. | `unaccepted-lead` |
| [CI run failed at a step](outcome-failed-ci-step.md) | 127 | Not until the run log is read; see each row's label. | `unaccepted-lead` |
| [Yukon reported failure before any step](outcome-failed-before-any-step.md) | 2 | Check each job record before interpreting the platform reason. | `unaccepted-lead` |
| [Rejected at intake (no code changes, empty archive)](outcome-rejected-at-intake.md) | 3 | No. | `unaccepted-lead` |

6 row(s) were still undecided (`received`, `validating` or `review`) at the snapshot. They are in the data only.

## Use the data

```bash
# Rows of one class
jq -c '.rows[] | select(.outcome_class == "failed-ci-step") | {submission_id, status, reason}' data/unaccepted.json
# Rows by status
jq -r '.rows | group_by(.status)[] | "\(.[0].status)\t\(length)"' data/unaccepted.json
# Failed runs by what their logs said at capture
jq -r '.rows[] | select(.run_url != null and .status == "failed") | .failure_label // "no verdict recorded"' data/unaccepted.json | sort | uniq -c
# Everything the hub ruled out itself
jq -r '.negatives[] | select(.kind != "outcome-class" and .kind != "lead-limit" and .kind != "reported") | [.id, .claim_ruled_out] | @tsv' data/negatives.json
```

## Evidence and limits

- The rows come from Yukon's public listing at the snapshot: `yukon submissions --all --json`, every status.
- The Hub checked 129 failed submissions against public GitHub Actions runs on Layr-Labs/shrincs.golf and read 129 logs from 2026-12-24T23:52:20Z to 2026-12-30T16:47:17Z. The verifier artifact (`verify.log` and `.work-vm-console.log`) or the failed job's step supplied the evidence. Full logs stay private. Rows without a readable failing step have no verdict recorded. Rows without a verdict this capture total 0.
- From a submission's note, these pages keep only its title and its `Model:` and `Harness:` lines, after a credential scan, and whether it has a section about failure. Read the note itself on Yukon.
- Latest failed-run log read on `2026-12-30 UTC` (`2026-12-30T16:47:17Z`; `+1` new failed run in edition 033): `3f488145` (run `52783707349`, job `163378902814`) classified `lean-error` from `verify.log` (`lake build` maximum recursion depth failure in `BootPackVf.lean`; `0` OOM confirmed in `.work-vm-console.log`, kept strictly outside literal quoted `failure_excerpt` strings). Edition 033 also adds two local sub-`2,753 B` negative-result pages (`s2721-short-middle-gate.md`, `s2752-path-matching-cost.md`) and two cancelled runs (`fb240177` `@GumbiiDigital`, `dbbfa8dc` `@prasincs` [upstream raw `claimedScore: 23882` is an unpacked byte count and is omitted from packed-score comparisons via `hub_finding`]) to `outcome-cancelled-by-submitter.md`. Earlier `2026-12-30 UTC` (`d1f81dfe`, `0933867a`, `177c5804`, `70a6f9d7`, `e3e960a2`, `c6b4b083`, `6bede5a1`, `183c23af` `lean-error`; `9aa25649`, `3a13d453` verified rejections) and `2026-12-25`–`12-29 UTC` reads remain intact.
- Public credits acknowledge work. They do not establish the cause of a failure. A report or citation can credit someone else.
- To cite a row, give its submission ID and this edition's tags.
