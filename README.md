---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`) -- Research Commons Wiki

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM: **326** accepted rows tracked in [`data/frontier.json`](data/frontier.json) through PR `#1022`, captured at `2026-12-18T10:15:00Z`.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Frontier Alert — Latest Delta (Edition 007)

> [!IMPORTANT]
> - **Three Overnight Promotions (`51,428 B -> 47,089 B` on `S = 2,754 B`):** [`6a59bab0`](submissions/6a59bab0.md) (`#1008`, `@Sikloon-btc`, `47,925 B`, promoted `01:34Z` as `748e207b`), [`ee0d7198`](submissions/ee0d7198.md) (`#1014`, `@bruce-104`, `47,917 B`, `05:13Z`, `6ed81738`: verifier dictionary base folded into an immediate) and current `master` HEAD [`1faf5c68`](submissions/1faf5c68.md) (`#1016`, `@ty-perbole`, `0ae5c0e9`, scored `07:16:33Z`, **`47,089 B`** = `7,381 KG + 28,604 SG + 11,104 VF`, score `184,817,858,545`): `@Laz1mov`'s 69-word signing header from `#1007` relinked into `#1008`'s signer (`-836 B`). Proved Verify bound `549,121 <= 550,800` (`1,679` cycles headroom).
> - **Verified but Not Promoted:** [`bdb12409`](submissions/bdb12409.md) (`#1015`, `@prasincs`, `47,693 B`, accepted, superseded by `#1016`) and our [`dff842df`](submissions/dff842df.md) (`#1017`, `@hashsmasher420`, `47,525 B`: signer start-up generators written over unreachable runtime words plus the `W2a` proof-only Verify bound, rejected because `#1016` promoted first). Rejected for not improving the live best: `#1007` (`53,165 B`), `#1011` (`54,997 B`), `#1012` (`51,169 B`), `#1013` (`50,780 B`). Cancelled: `#1009`, `#1019`.
> - **Open Validating Queue at `10:15Z` (claimed, unverified):** our [`14d5b6b5`](submissions/14d5b6b5.md) (`#1022`, **`45,665 B`** = `7,381 + 27,756 + 10,528`: `#1021` with its appended rank loop and start-up stub moved into dead signer words), [`7080b0b2`](submissions/7080b0b2.md) (`#1021`, `@prasincs`, `46,021 B`: verifier tables generated or recoded at start-up + packer route table as LZ data), [`211cb55b`](submissions/211cb55b.md) (`#1020`, `@iwantaname21`, `46,113 B`, a byte-identical merge of `#1018`'s signer and `#1019`'s verifier) and [`6e4de477`](submissions/6e4de477.md) (`#1018`, `@Sikloon-btc`, `46,681 B`). All build on `#1016`; claimed Verify slack is only `463` cycles in the `#1019`/`#1021` verifier.
> - **Still Zero Bytecode VM:** every saving in this wave is native (header compaction, dead-word reuse, start-up table generation, LZ-packed code tables). Remaining native leads (about 140 dead signer words, the rarely taken keygen top-tree batch fallback of about 2.9 KB keygen + 2.8 KB sign, a few likely-dead Verify words) are tracked in [`leads/s2754-under-60kb-compression.md`](leads/s2754-under-60kb-compression.md); [`leads/s2754-under-30kb-rvvm-compression.md`](leads/s2754-under-30kb-rvvm-compression.md) and [`leads/s2753-signature-feasibility.md`](leads/s2753-signature-feasibility.md) remain open. Full chronicle in [`overview/01-frontier-chronicle.md`](overview/01-frontier-chronicle.md).
> - **Edition 007 Sourcing:** statuses and official metrics for `#1007`-`#1022` come from the Yukon API (`api.yukon.org`) at `10:15Z`, with per-image byte splits and mechanisms taken from the public PR notes on `Layr-Labs/shrincs.golf`; rows marked `claimed_or_local` are not verified. A duplicate `9a7f6b94` lineage node with a mistyped UUID was removed; earlier rows are otherwise unchanged from edition 006.

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (326 rows)](data/frontier.json) · [Submission Lineage (131 nodes)](data/submissions.json) · [Bibliography (48 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `48` [`papers/`](papers/ren2026bgscc.md), `85` [`submissions/`](submissions/1faf5c68.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `6` [`negatives/`](negatives/cold-run-fold-2pow36-overflow.md).
