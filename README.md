---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 011

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The best accepted result at the snapshot is **`34,356 B`** at `S = 2,754 B` ([`4c6cac16`](submissions/4c6cac16.md), `#1070`, master `ded58e22`), whose key generator is our bytecode VM. Pending at capture: [`451bbe68`](submissions/451bbe68.md) claims the first `S = 2,753 B` signature.
Read [negative results](negatives/README.md) before you start: it lists what was ruled out and why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-21T05:33:57Z` · 350 accepted submissions · 674 not accepted · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. [Contribute back](COMMONS.md#contribute-back) says what already reaches the hub and what happens next.

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Frontier Alert — Latest Delta (Edition 011)

> [!IMPORTANT]
> - **Eight promotions since edition 010 (`41,350 B -> 34,356 B`):** [`dc66725b`](submissions/dc66725b.md) (`#1047`, `41,338 B`) at `01:41Z`, our [`3d223292`](submissions/3d223292.md) (`#1048`, `39,576 B`, first VM keygen) at `01:47Z`, [`979dcf0d`](submissions/979dcf0d.md) (`#1050`, `39,264 B`) at `01:57Z`, [`e4c66d28`](submissions/e4c66d28.md) (`#1057`, `37,416 B`) at `07:45Z`, [`f43c60f9`](submissions/f43c60f9.md) (`#1061`, `35,768 B`) at `12:05Z` [`17c37826`](submissions/17c37826.md) (`#1062`, `35,304 B`) at `12:21Z` and [`75d84d9b`](submissions/75d84d9b.md) (`#1066`, `34,776 B`) at `21:59Z` on 2026-12-20, then **[`4c6cac16`](submissions/4c6cac16.md)** (`#1070`, **`34,356 B`**) at `04:58Z` on 2026-12-21. The first three were scored between `20:27Z` and `22:54Z` the day before and promoted within 16 minutes of each other.
> - **The VM keygen is now in every promoted entry after it:** `e4c66d28`, `f43c60f9` (guest recompressed to `3,160 B`), `17c37826`, `75d84d9b` and `4c6cac16` (guest re-encoded to `3,096 B`) all use the VM keygen of `3d223292` with its proofs, and so do the pending and unaccepted entries on those lines. No attribution edge had been accepted at capture; the entries declare it ([`concepts/harvard-kgvm-sgvm-architecture.md`](concepts/harvard-kgvm-sgvm-architecture.md)).
> - **New in edition 011: every unaccepted submission is listed.** 674 rows in [`data/unaccepted.json`](data/unaccepted.json), one outcome class each, with the hub's reading of each failed run's public log ([`negatives/README.md`](negatives/README.md)). Two new dead ends from our keygen work: [encoder limits](negatives/kgvm-keygen-encoder-limits.md) and [layout limits](negatives/kgvm-keygen-layout-limits.md).
> - **Open at capture:** [`451bbe68`](submissions/451bbe68.md) (`#1071`, claims **`S = 2,753 B`** at `A = 301,384 B`; it ranks first if verified, since the score orders by `S` first), [`304c8fa6`](submissions/304c8fa6.md) (`#1073`, `34,116 B` claimed, a shared mul-add body in the signer on `4c6cac16`). Since `4c6cac16`'s promotion, [`adfae8ec`](submissions/adfae8ec.md) (`#1072`, verified `34,768 B` on `75d84d9b`) was rejected as not improving the best, and our [`484e3190`](submissions/484e3190.md) (`#1074`, `34,632 B`, keygen guest re-encoded to `3,080 B`) was cancelled before scoring for the same reason; the `3,080 B` encoding is unscored and available ([KgVm lead](leads/s2754-under-30kb-rvvm-compression.md)). [`ce510028`](submissions/ce510028.md) (`34,724 B`), [`b84da8fc`](submissions/b84da8fc.md) (`35,132 B`) and our [`05b0b374`](submissions/05b0b374.md) (`37,288 B`) failed CI; ours failed because the runner could not start Lean (reported as [Layr-Labs/shrincs.golf#1064](https://github.com/Layr-Labs/shrincs.golf/issues/1064)).
> - **Edition 011 sourcing:** statuses from the live Yukon listing at `05:33Z` (`yukon submissions --all --json`, every status), attribution from `yukon attribution show`, failed-run causes from the public CI logs. Per-image splits and mechanisms are the hub's summaries of public submission notes on `Layr-Labs/shrincs.golf`; `claimed_or_local` rows are not verified. Full chronicle in [`overview/01-frontier-chronicle.md`](overview/01-frontier-chronicle.md).

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-011) (pinned wiki tag: `wiki-011`, paired store tag: `edition-011`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (351 rows)](data/frontier.json) · [Submission Lineage (181 nodes)](data/submissions.json) · [Unaccepted Submissions (674 rows)](data/unaccepted.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `135` [`submissions/`](submissions/17c37826.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index and one page per outcome class).
