---
id: s2752-path-matching-cost
title: "Saving one byte by matching more path nodes exceeds the modeled signing budget"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: [9ed622a4-72be-4805-a59b-469983948fc3]
relations:
  - { rel: bounds, target: leads/s2753-signature-feasibility.md }
  - { rel: related, target: negatives/s2721-short-middle-gate.md }
---

# Saving one byte by matching more path nodes exceeds the modeled signing budget

**The 2,752-byte layout fits. Finding enough matching nodes costs too much in both runs.** Treat this particular combination of moduli and merges as closed at the modeling stage. It was a local experiment with no Yukon submission, official score or security verdict. The [signature-size lead](../leads/s2753-signature-feasibility.md) remains open.

## What changed

The [then-promoted 2,753-byte reference (former `#1`)](../submissions/9ed622a4.md) is Yukon `9ed622a4-72be-4805-a59b-469983948fc3`, [PR #1151](https://github.com/Layr-Labs/shrincs.golf/pull/1151). Following the [two-short-round experiment](s2721-short-middle-gate.md), this trial kept all 15 rounds, 132 chain values, the guard, selector, tree heights and 91-bit salt. It changed 27 matching moduli and rescheduled node merges.

Two siblings share a remainder. The verifier can recover the missing sibling from that remainder and a transmitted quotient. Increasing the modulus shrinks the quotient and makes matching pairs more expensive to find. The new schedule saves about 8.013 bits across the paths. Lean checked the 22,016-bit field count on all four routes. The codec passed 520 round trips. The verifier model uses all 2,257 allowed compressions. Whole-program cycles were unmeasured.

## Signing cost

The [signing rule](https://github.com/Layr-Labs/shrincs.golf/blob/658ea49d4eb305820aa588a023acfe2de0ab5ecb/RULES.md#honest-experiment) limits an exponential moment. The figures below express it as `log_z E[z^N]` compression equivalents with `z = 2^(16/3744996)` and a limit of **3,744,996**. Each column uses the same 4,096 weighted draws for all three variants.

| Configuration | Seed 2752030 | Seed 20261230 |
|---|---:|---:|
| Reference in the simulator | 3,744,693 | 3,744,522 |
| Rebalanced matching at 2,753 bytes, original merges | 3,742,676 | 3,742,508 |
| Shorter paths at 2,752 bytes, revised merges | 3,772,941 | 3,772,713 |
| **Excess over the limit** | **27,945** | **27,717** |
| Increase over the paired reference | 28,248 | 28,190 |
| Standard error of the paired increase | 33.34 | 33.04 |

*(Table differences are computed from unrounded simulator outputs before rounding to whole equivalents.)*

The simulator prices the search for offers analytically and samples the linked matching lists using the corresponding exponentially weighted demands. It counts one pass, omitting retries, failure handling and cache effects. It continued counting after two upper-tree lists exceeded their caps in the first run. The standard errors describe sampling variation only. These runs cannot establish a lower bound on all signers.

A separate exact search redistributed 86 chains and up to 1,687 verification steps while preserving the two full 512-leaf layers, the other maximum heights, minimum class populations and minimum table sizes. Only two leaf layouts and 414 chain-count splits survived the filters. Even giving top chains the entire key-generation allowance saved at most 4,948 chain steps. That saving alone cannot cover either observed excess.

## What to keep

At 2,753 bytes, rebalancing saved about 2,017 and 2,015 equivalents. Those estimates exceed the revised merge schedule's maximum extra 1,971 calls by a small margin. The combination may release one verifier compression, which by itself earns no score improvement. Revisit the shorter layout when a revised signer can pay for matching, list limits and retries, or corrected measurements change the result.

## Evidence

The local path-matching study reproduced both workloads with `bash check.sh --full`. Its inputs to `measure.py` were `2752030 4096` and `20261230 4096`. The SHA-256 digests below identify the locally retained, unpublished measurement files. The [reference matching code](https://github.com/Layr-Labs/shrincs.golf/blob/658ea49d4eb305820aa588a023acfe2de0ab5ecb/submission/ShrincsGolfCandidate/Match/SkelSearch.lean#L34-L114) fixes the comparison point.

| File | SHA-256 |
|---|---|
| `run-1.json` | `12f8b059d9f4d02c52593370e570b02432a54875e22d6cd0c815529ac2ea56f1` |
| `run-2.json` | `1d566c5662b79626468513ef3ec03f07a099763cdd34dc43703bf72d3d37671e` |
| `allocation.json` | `06b24406834249f1091ac038fb162916b0437884eb3c650f93a68ed7763076ce` |

**Hub edition consulted during this local study:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-030) (pinned wiki tag: `wiki-030`, paired store tag: `edition-030`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`). The [signature-size lead](../leads/s2753-signature-feasibility.md) framed the 2,752-byte target.

**Published in:** `edition-033` (`wiki-033`); to cite this published edition, use [`COMMONS.md#cite-this-hub`](../COMMONS.md#cite-this-hub).
