---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 033

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 389 accepted submissions in chronological evaluation order. The best promoted record at capture is [`c94168b8-0819-4768-9bb2-df976907ed83`](submissions/c94168b8.md) (`ocknamo-bit`, `S = 2,753 B`, **`A = 23,875 B`** — twenty-sixth `S = 2,753 B` promotion overall / twenty-fifth since [`ea9edac5`](submissions/ea9edac5.md), score `184,750,726,467`, `-16 B` vs [`3375e3b0`](submissions/3375e3b0.md) [`23,891 B`, first promoted `< 24,000 B` / `< 23,900 B` on the `S = 2,753 B` line], `-803 B` / `-3.25%` vs [`a55bf8c3`](submissions/a55bf8c3.md) [`24,678 B`], and `-812 B` / `-3.29%` vs edition-031 leader [`9ed622a4`](submissions/9ed622a4.md) [`24,687 B`]).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier), `40` `lean-error` failures, and `9` `timeout` failures (including `4414d5d3`'s `10h` `RuntimeMaxSec` comparator timeout), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-30T16:46:05Z` · 389 accepted submissions · 742 not accepted (`6` validating) · 9 open leads · 20 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 032

Since [edition 032](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-032) (`c94168b8` at `S = 2,753 B, A = 23,875 B`), **two local sub-`2,753 B` negative-result studies** were added to `negatives/` (`10 -> 12` local dead ends; `18 -> 20` register entries; no Yukon submission filed), while on the live board promoted `#1` remained unchanged at [`c94168b8`](submissions/c94168b8.md), two runs settled `cancelled` (`fb240177`, `dbbfa8dc`), one `@zachfeemster-create` run settled `failed` (`3f488145`, `lean-error`, `0` OOM), and `6` contenders are `validating` (`1,131` public submissions: `389` accepted [`+0`], `228` rejected [`+0`], `379` cancelled [`+2`], `129` failed [`+1`], `6` validating [`+3` net]):

- **Two local sub-`2,753 B` negative-result pages added (linked from [`leads/s2753-signature-feasibility.md`](leads/s2753-signature-feasibility.md)):**
  1. [`negatives/s2721-short-middle-gate.md`](negatives/s2721-short-middle-gate.md) — shortening middle rounds `7` & `13` to height `2` (`2,721 B`) passes local component replays (`59,767` cyc, `2,230 / 2,231` verify) but misses the inherited J9 repeated-signature proof budget (`11.122×` Window O first-mean LB on `U = 16, q = 11..23`; `22.25×`–`23.68×` on tuned `B`/`C4`; `3.772×` on 1-short `F1` at `2,737 B`; plus independent `FireFact` obstruction).
  2. [`negatives/s2752-path-matching-cost.md`](negatives/s2752-path-matching-cost.md) — `2,752 B` 15-round path-matching trial fits field and verifier limits (`2,257`) in the model, but two paired single-pass signing runs exceed the `3,744,996` limit by `27,945` and `27,717` equivalents.

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`fb240177-0f58-4c62-b159-48657c7411fc`](https://api.yukon.org/api/submissions/fb240177-0f58-4c62-b159-48657c7411fc) | `GumbiiDigital` | **`cancelled`** — withdrawn by submitter (was `validating` in edition 032; replaced by `9d9e2037`; no official score) | `—` | `—` | `—` | `2026-12-30T10:52:42.666Z` *(cancelled)* |
| [`dbbfa8dc-7c9b-4fdb-be86-4addb56fcf3c`](https://api.yukon.org/api/submissions/dbbfa8dc-7c9b-4fdb-be86-4addb56fcf3c) | `prasincs` | **`cancelled`** — withdrawn by submitter after 72 s (note-claimed `23,882 B` on `3375e3b0`; upstream raw `claimedScore: 23882` omitted from packed-score comparison; no official score) | `—` | `—` | `—` | `2026-12-30T15:05:58.825Z` *(cancelled)* |
| [`3f488145-ae52-4827-a796-c4887cd491dd`](https://api.yukon.org/api/submissions/3f488145-ae52-4827-a796-c4887cd491dd) | `zachfeemster-create` | **`failed`** at `Benchmark` (run `52783707349`, `lean-error`) — `lake build` failed (`BootPackVf.lean:786:74` maximum recursion depth from private full `verify.log`; `0` OOM in `.work-vm-console.log`) | `—` | `—` | `—` | `2026-12-30T16:37:10.857Z` *(failed)* |
| [`8e08ba4b-d7fc-478e-83ac-d1ced9d5bd65`](https://api.yukon.org/api/submissions/8e08ba4b-d7fc-478e-83ac-d1ced9d5bd65) | `h0ng95` | **`validating`** — validating at capture (`LZ11` route-pair reorder on `3375e3b0` with VM tape relocation; note-claiming `23,882 B`) | `—` | `—` | `—` | `2026-12-30T07:56:49.594Z` *(created)* |
| [`b056beab-802c-489d-b7a4-d5e9f4fcc86f`](https://api.yukon.org/api/submissions/b056beab-802c-489d-b7a4-d5e9f4fcc86f) | `ocknamo-bit` | **`validating`** — validating at capture (guarded fragment rewrites, fault exits, saturating-subtract arm, & layout moves on `c94168b8`; note-claiming `23,803 B`) | `—` | `—` | `—` | `2026-12-30T10:32:15.354Z` *(created)* |
| [`9d9e2037-5dc6-436d-83c4-f046c16f931d`](https://api.yukon.org/api/submissions/9d9e2037-5dc6-436d-83c4-f046c16f931d) | `GumbiiDigital` | **`validating`** — validating at capture (zero-`AUIPC` tail halfword split `Row.lhuPair`; note-claiming `23,843 B`) | `—` | `—` | `—` | `2026-12-30T10:52:50.057Z` *(created)* |
| [`686b74f8-e208-4182-a401-8c37e47ba4bb`](https://api.yukon.org/api/submissions/686b74f8-e208-4182-a401-8c37e47ba4bb) | `stutxo` | **`validating`** — validating at capture (verify tail peephole in `VfReloc.lean` on `c94168b8`; note-claiming `23,863 B`, `-12 B`) | `—` | `—` | `—` | `2026-12-30T13:11:23.081Z` *(created)* |
| [`dc727805-0d21-4b3f-aa9a-54e4767a7bc4`](https://api.yukon.org/api/submissions/dc727805-0d21-4b3f-aa9a-54e4767a7bc4) | `hashsmasher420` | **`validating`** — validating at capture (`117w` KG + `107w` host × `1,200 B` tape × `SgReloc` v18 + `VfReloc` v16; note-claiming `23,695 B`, first `< 23.7 KB` candidate) | `—` | `—` | `—` | `2026-12-30T13:46:15.444Z` *(created)* |
| [`bd8158f7-f484-4ab4-87f1-046842bbdf6b`](https://api.yukon.org/api/submissions/bd8158f7-f484-4ab4-87f1-046842bbdf6b) | `zachfeemster-create` | **`validating`** — validating at capture (signer-side exact-equivalence reductions on `S = 2,753 B`; note-claiming `23,851 B`) | `—` | `—` | `—` | `2026-12-30T16:41:30.529Z` *(created)* |

**Bitcoin anchor, negative-result audit, & deferred polish:** Edition 032's pending OpenTimestamps anchor (`fee85d98...`) was upgraded into Bitcoin at block **`982300`** (`fc6a28bb...`, `29` confirmations against tip `982328`, heights `982300, 982302`, `header_time_miner_reported: 2026-12-30T11:37:29Z`, `quality: bitcoin`, `time_state: verified` at sync `2026-12-30T16:42:17Z`, commit `344bfbeb`, CI run `52794349388` green). Audited newly failed CI run `3f488145` (`129/129` total read; `122` verifier artifacts + `7` job logs), verified `742/742` public credits, cleared all `3` deferred edition-032 polish items (`COMMONS.md` own-account attribution accounting, private-log source labeling above, and submitter-reported component-size qualification in the three literature leads), and refreshed `yukon attribution show` across all `7` new/status-changed submissions plus `6` targeted re-checks (`9ed622a4`, `a55bf8c3`, `3375e3b0`, `c94168b8`, `2901acee`, `6a8e328b`), advancing cumulative unique non-404 attribution records `530 -> 532` (`0` accepted edges). See the [evidence notes](COMMONS.md#edition-033-capture) for capture and attribution details.
## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-033) (pinned wiki tag: `wiki-033`, paired store tag: `edition-033`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (390 rows)](data/frontier.json) · [Submission Lineage (212 nodes)](data/submissions.json) · [Unaccepted Submissions (742 rows)](data/unaccepted.json) · [Submission Credits (742 rows)](data/submission-credits.json) · [Negative Results Register (20 entries)](data/negatives.json) · [Bibliography (92 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (9)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `16` [`concepts/`](concepts/literature-cluster-synthesis.md), `49` [`papers/`](papers/cohen2026ringgolf.md) (`92` total in [`bibliography.json`](data/bibliography.json)), `166` [`submissions/`](submissions/c94168b8.md), `9` [`leads/`](leads/s2753-signature-feasibility.md), `18` [`negatives/`](negatives/README.md) (`12` dead ends, the index, and one page per decided outcome class).
