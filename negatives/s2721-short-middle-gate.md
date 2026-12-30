---
id: s2721-short-middle-gate
title: "Two shorter middle rounds miss the repeated-signature proof budget at 2,721 bytes"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: [9ed622a4-72be-4805-a59b-469983948fc3]
relations:
  - { rel: bounds, target: leads/s2753-signature-feasibility.md }
  - { rel: related, target: concepts/bgs-cc-guarded-dag.md }
---

# Two shorter middle rounds miss the repeated-signature proof budget

**Stop the machine port of this 2,721-byte design.** Its two missing chain values save 32 bytes. The local audit found that the inherited J9 proof cannot certify the changed selection and tree structure for repeated signing. The broader [shorter-signature lead](../leads/s2753-signature-feasibility.md) remains open.

## What was tested

The reference is the [then-promoted 2,753-byte design (former `#1`)](../submissions/9ed622a4.md), Yukon `9ed622a4-72be-4805-a59b-469983948fc3`, [PR #1151](https://github.com/Layr-Labs/shrincs.golf/pull/1151), at [`658ea49d4eb305820aa588a023acfe2de0ab5ecb`](https://github.com/Layr-Labs/shrincs.golf/tree/658ea49d4eb305820aa588a023acfe2de0ab5ecb).

The experimental layout kept the four upper layers and shortened zero-based rounds 7 and 13 from three levels to two. It also changed the paired digit tables and used direct merges in rounds 2 through 13. This cut middle openings from 36 to 34. It was a local research prototype with no Yukon submission, official rejection or score.

| Check | Result | Scope |
|---|---|---|
| Signature field layout | 21,768 bits, exactly 2,721 bytes | Packing arithmetic |
| Verification work | 2,230 projected compressions against 2,231 allowed | Component cost model |
| Middle reconstruction | 59,767 cycles and 380 hash calls in each of three Lean machine replays | Component only |
| Repeated-signature proof | The audit reports a lower bound of 11.122 times the entire Window O first-mean allowance | Original two-short prototype under J9 |

## Why this closes the variant

The implementation reproduced the intended output on honest paths. That answers a correctness question. The [benchmark](https://github.com/Layr-Labs/shrincs.golf/blob/658ea49d4eb305820aa588a023acfe2de0ab5ecb/RULES.md#required-lean-statements) separately requires a proof covering repeated use. The original prototype exceeded one proof allowance even with only part of the required sum counted. The audit also identified a separate failure of the inherited `FireFact` argument. The table's 11.122 figure is a ratio to a proof budget. It does not measure a forgery rate.

The audit screened 15 variants. Its wider checks also rejected the two tuned two-short alternatives and the tested one-short fallback at 2,737 bytes. Results for those variants should not be assigned to the original prototype. This evidence establishes neither a universal 2,753-byte minimum nor a finding against the promoted construction.

## What to keep and when to revisit

Keep the packing, selector and honest reconstruction tests as component checks. Require a repeated-signature argument for the exact proposed distribution and tree structure before spending time on another full RISC-V port. Reopen this variant if a new proof covers both failed obligations under the unchanged benchmark or if corrected evidence overturns the audit.

## Evidence

The 30 December 2026 SHRINCS+ engineering audit, `shrincs-2721-security-gate-report.md`, records the original decision in its executive verdict, the variant comparison in section 2 and reproducibility limits in section 6. Its SHA-256 is `e1466bfbd638ab9d9fc8384573da7555ab0f413a8995a117ed52edbab53d0a91`. The audit is local. Its negative bounds are numerical results, with no Lean certification. The component proofs and replays have a narrower scope.

**Hub edition consulted during this local study:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-030) (pinned wiki tag: `wiki-030`, paired store tag: `edition-030`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`). The [earlier architecture limit](../negatives/s2753-feasibility-nogo.md) helped scope the result to the construction actually tested.

**Published in:** `edition-033` (`wiki-033`); to cite this published edition, use [`COMMONS.md#cite-this-hub`](../COMMONS.md#cite-this-hub).
