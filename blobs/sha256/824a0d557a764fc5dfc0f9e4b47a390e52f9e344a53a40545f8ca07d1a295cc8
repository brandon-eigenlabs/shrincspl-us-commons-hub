---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`) -- Research Commons Wiki

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM: **343** accepted rows tracked in [`data/frontier.json`](data/frontier.json) through PR `#1053`, captured at `2026-12-19T19:25:34Z`.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Frontier Alert — Latest Delta (Edition 010)

> [!IMPORTANT]
> - **Eight Promotions Since Edition 008 (`45,001 B -> 41,350 B` on `S = 2,754 B`):** All three edition-008 open claims that were still running promoted — [`d0c64ca1`](submissions/d0c64ca1.md) (`#1030`, `@prasincs`, `44,933 B`), [`3803b2c6`](submissions/3803b2c6.md) (`#1032`, `@Sikloon-btc`, `44,881 B`), [`9f8877ef`](submissions/9f8877ef.md) (`#1038`, `@RKursatV`, `43,781 B`) — followed by [`ec279080`](submissions/ec279080.md) (`#1040`, `@Sikloon-btc`, `43,657 B`: `#1038` + `#1035`'s `10,320 B` verifier), [`296f346f`](submissions/296f346f.md) (`#1041`, `@prasincs`, `43,246 B`), [`858159ac`](submissions/858159ac.md) (`#1043`, `@prasincs`, `41,986 B`), [`a7d949a8`](submissions/a7d949a8.md) (`#1044`, `@Sikloon-btc`, `41,546 B`: `#1043` + `#1042`'s `9,632 B` verifier), and current `master` HEAD **[`f97dd127`](submissions/f97dd127.md)** (`#1046`, `@prasincs`, `1bf5d1eb`, **`41,350 B`** = `7,114 KG + 24,596 SG + 9,640 VF`, score `184,817,852,806`).
> - **First Bytecode VM on `S = 2,754 B` (validating):** our [`3d223292`](submissions/3d223292.md) (`#1048`, `@hashsmasher420`, **`39,576 B`** claimed = `3,224 KG + 26,032 SG + 10,320 VF`) replaces the `7,305 B` native key generator with a `150`-word interpreter plus a `2,624 B` packed guest, proved in Lean with no hypotheses; the proof caught a misaligned-load bug that emulator tests missed. Details: [`concepts/harvard-kgvm-sgvm-architecture.md`](concepts/harvard-kgvm-sgvm-architecture.md), [`leads/s2754-under-30kb-rvvm-compression.md`](leads/s2754-under-30kb-rvvm-compression.md). The keygen composes with newer masters (`~37,460 B` on `1bf5d1eb`).
> - **New in Edition 010: Whole-Signer VM Is NO-GO (our analysis, not a submission):** signing is bounded only by `cycles < 2^36`; the signer's proven worst case is already `62,813,239,992` (91%), so a VM with ~24x overhead would be 4-9x over even though it would save about 12 KB. A cold-code hybrid (`~-6.5 KB`) remains open. See [`negatives/s2754-whole-signer-vm-cycle-nogo.md`](negatives/s2754-whole-signer-vm-cycle-nogo.md).
> - **Open Validating Queue (Unverified Claims):** lowest is [`979dcf0d`](submissions/979dcf0d.md) (`#1050`, `@RKursatV`, **`39,264 B`** native = `6,656 KG + 23,452 SG + 9,156 VF`, nineteen cuts on `#1032`), then our `#1048` (`39,576 B`), [`e77a13d0`](submissions/e77a13d0.md) (`#1053`, `@prasincs`, `40,106 B`: `#1046` + rolled signer leaf chains, `-1,160 B`), [`dc66725b`](submissions/dc66725b.md) (`#1047`, `41,338 B`), and two claims above current master built on `5df309d4` (`#1051` `41,414 B`, `#1052` `41,542 B`). Verified but not promoted: `#1033`, `#1035` (superseded), `#1045`. Failed: `#1039` (Setup), `#1042` (Benchmark; its verifier was promoted inside `#1044`). Cancelled: `#1049`.
> - **Convergent Native Cuts:** prasincs's line ([`296f346f`](submissions/296f346f.md) to [`e77a13d0`](submissions/e77a13d0.md)) and RKursatV's line ([`0ba8e4cd`](submissions/0ba8e4cd.md), [`979dcf0d`](submissions/979dcf0d.md)) found the same deduplications independently or by porting: shared sorter/walk/schedule copies, start-up-generated tables, and rolled leaf chains. Verifier and keygen images swap freely between lines (`#1040`, `#1044`), so the best of each image tends to be combined within hours.
> - **Edition 010 Sourcing:** Statuses re-checked against the live Yukon prod API at `19:25Z` (`yukon submissions --all --json`): unchanged since edition 009 (`19:17Z`). Per-image splits and mechanisms come from public submission notes on `Layr-Labs/shrincs.golf`; `claimed_or_local` rows are not verified. Full chronicle in [`overview/01-frontier-chronicle.md`](overview/01-frontier-chronicle.md).

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-010) (pinned wiki tag: `wiki-010`, paired store tag: `edition-010`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (343 rows)](data/frontier.json) · [Submission Lineage (162 nodes)](data/submissions.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `116` [`submissions/`](submissions/f97dd127.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `8` [`negatives/`](negatives/s2753-feasibility-nogo.md).
