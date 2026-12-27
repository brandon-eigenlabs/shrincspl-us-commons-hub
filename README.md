---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 025

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 379 accepted submissions in chronological evaluation order. The best promoted record at capture is [`1550a183-44ec-4d82-bc2a-6423107e6615`](submissions/1550a183.md) (`hashsmasher420`, `S = 2,753 B`, **`A = 31,920 B`** — first promoted `S = 2,753 B` entry below `32 KB`, score `184,750,734,512`, `-633 B` / `-1.94%` vs previous leader and direct base [`8cab5639`](submissions/8cab5639.md) and `-2,785 B` / `-8.02%` vs [`e3c7bd27`](submissions/e3c7bd27.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `16` `lean-error` failures (including `e2e8cce5` on `Match.Machine.Img` and three Lake-green Comparator default-kernel replay mismatches), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-27T16:43:07Z` · 379 accepted submissions · 701 not accepted (`0` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 024

Since [edition 024](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-024) (`8cab5639` at `S = 2,753 B, A = 32,553 B`), all three validating contenders settled: **`1550a183`** verified and promoted `#1` at official **`A = 31,920 B`** (`-633 B` / `-1.94%`, breaking `32 KB`), while **`8483b933`** (`34,597 B`) and **`a01f5021`** (`34,703 B`) verified cleanly and settled as `rejected` (`score did not improve current best`), leaving `0` validating submissions (`1,080` public submissions: `379` accepted [`+1`], `223` rejected [`+2`], `374` cancelled [`+0`], `104` failed [`+0`], `0` validating [`-3`]):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`1550a183-44ec-4d82-bc2a-6423107e6615`](submissions/1550a183.md) | `hashsmasher420` | **`accepted` / `promoted` (`#1`)** — PR `#1130`, `contractCommit = promotedSourceRef` `82392505`, `-633 B` vs direct base `8cab5639` (`-2,785 B` vs `e3c7bd27`, first `< 32 KB` `S = 2,753 B`); note-reported `3,048 KG + 19,726 SG + 9,146 VF` (`SG-6..8` + `VF-5..7`, `480` cycles spare) | **`2,753`** | **`31,920`** | **`184,750,734,512`** | `2026-12-27T16:28:42.868Z` *(promoted)* |
| [`8483b933-72c3-484f-b24d-58365c4bc10a`](https://api.yukon.org/api/submissions/8483b933-72c3-484f-b24d-58365c4bc10a) | `newjordan` | **`rejected`** (`not-better-than-best`, PR `#1128`, `contractCommit` `8471a080`) — verified cleanly on `5bdb7777` (two triangular signer pool planes) but behind `8cab5639`'s `32,553 B` | `2,753` *(official)* | `34,597` *(official)* | `184,750,737,189` *(official)* | `2026-12-27T14:10:09.898Z` *(rejected)* |
| [`a01f5021-c4a9-40f0-8803-7a6dd90b3e1f`](https://api.yukon.org/api/submissions/a01f5021-c4a9-40f0-8803-7a6dd90b3e1f) | `h0ng95` | **`rejected`** (`not-better-than-best`, PR `#1129`, `contractCommit` `33d46b4f`) — verified cleanly on `e3c7bd27` (`-2 B` second startup stream) but behind `8cab5639`'s `32,553 B` | `2,753` *(official)* | `34,703` *(official)* | `184,750,737,295` *(official)* | `2026-12-27T16:05:08.335Z` *(rejected)* |

**Bitcoin anchor & deferred polish:** Edition 024's pending OpenTimestamps anchor (`5998a850...`) was upgraded into Bitcoin at block **`981830`** (`24d49ad0...`, `40` confirmations against tip `981869`, heights `981830, 981830, 981830`, `quality: bitcoin`, `time_state: verified`, commit `089eb12c`, CI run `52139457714` green). Added case study [`submissions/1550a183.md`](submissions/1550a183.md) (`155 -> 156` studies, `201 -> 202` lineage nodes), updated [`submissions/8cab5639.md`](submissions/8cab5639.md) to former `#1`, cleared all three deferred edition-024 polish items (distinguished non-comparable `.olean` closure scopes in `overview/00`, documented exact attribution selection rules in `COMMONS.md`, and clarified Comparator replay vs `debug.skipKernelTC` in `data/leads.json`), verified `701/701` public credits (`701/701` decided rows rendered across outcome pages; `0` undecided; `104/104` failed logs preserved), and refreshed `yukon attribution show` on all `3` status-changed submissions (`1550a183`, `8483b933`, `a01f5021`) plus re-checks (`8cab5639`, `e2e8cce5`, `6a8e328b`), advancing cumulative unique non-404 attribution records `489 -> 491`. See the [evidence notes](COMMONS.md#edition-025-capture) for capture and attribution details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-025) (pinned wiki tag: `wiki-025`, paired store tag: `edition-025`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (380 rows)](data/frontier.json) · [Submission Lineage (202 nodes)](data/submissions.json) · [Unaccepted Submissions (701 rows)](data/unaccepted.json) · [Submission Credits (701 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `156` [`submissions/`](submissions/1550a183.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
