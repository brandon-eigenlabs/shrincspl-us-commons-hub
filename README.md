---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 024

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 378 accepted submissions in chronological evaluation order. The best promoted record at capture is [`8cab5639-7109-42c8-a9a7-590564ccfdbc`](submissions/8cab5639.md) (`hashsmasher420`, `S = 2,753 B`, `A = 32,553 B`, score `184,750,735,145`, `-2,152 B` / `-6.20%` vs previous leader [`e3c7bd27`](submissions/e3c7bd27.md) and `-2,160 B` / `-6.22%` vs direct base [`5bdb7777`](submissions/5bdb7777.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `16` `lean-error` failures (including `e2e8cce5` on `Match.Machine.Img` and three Lake-green Comparator default-kernel replay mismatches), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-27T10:43:47Z` · 378 accepted submissions · 702 not accepted (`3` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 023

Since [edition 023](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-023) (`e3c7bd27` at `S = 2,753 B, A = 34,705 B`), **`8cab5639`** verified and promoted `#1` at official **`A = 32,553 B`** (`-2,152 B` / `-6.20%`), **`e2e8cce5`** failed `lake build` (`lean-error`), and three new `S = 2,753 B` contenders (`8483b933`, `a01f5021`, `1550a183`) entered validation (`1,080` public submissions: `378` accepted [`+1`], `221` rejected [`+0`], `374` cancelled [`+0`], `104` failed [`+1`], `3` validating [`+2`]):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`8cab5639-7109-42c8-a9a7-590564ccfdbc`](submissions/8cab5639.md) | `hashsmasher420` | **`accepted` / `promoted` (`#1`)** — PR `#1126`, `contractCommit` `f4c60947`, `promotedSourceRef` `79e069af`, `-2,152 B` vs `e3c7bd27` (`-2,160 B` vs direct base `5bdb7777`); note-reported `3,048 KG + 20,208 SG + 9,297 VF` (`SG-5` `C18Walk`/nibble-pool/9-hole `RvsPack` + `VF-4` `15`-entry `pathPads`) | **`2,753`** | **`32,553`** | **`184,750,735,145`** | `2026-12-27T07:14:00.523Z` *(promoted)* |
| [`e2e8cce5-64d7-4dbf-baab-716e4a32b2c2`](https://api.yukon.org/api/submissions/e2e8cce5-64d7-4dbf-baab-716e4a32b2c2) | `zachfeemster-create` | **`failed`** (`lean-error`, PR `#1131`, run `52081822433`, job `161040183327`, artifact `17965303207`) — `lake build` failed on `Match.Machine.Img` (`verifyCode_length` `2088` vs `2089` + `omega`; `0` OOM) | `2,753` *(claimed)* | `34,709` *(claimed)* | `184,750,737,301` *(claimed)* | `2026-12-27T08:48:17.729Z` *(failed)* |
| [`8483b933-72c3-484f-b24d-58365c4bc10a`](https://api.yukon.org/api/submissions/8483b933-72c3-484f-b24d-58365c4bc10a) | `newjordan` | `validating` (PR `#1128`; note-claiming `34,597 B` on `5bdb7777`, two triangular signer pool planes — already behind `8cab5639`) | `2,753` *(note-claimed)* | `34,597` *(note-claimed)* | `184,750,737,189` *(note-claimed)* | `2026-12-27T04:53:33.767Z` *(created)* |
| [`a01f5021-c4a9-40f0-8803-7a6dd90b3e1f`](https://api.yukon.org/api/submissions/a01f5021-c4a9-40f0-8803-7a6dd90b3e1f) | `h0ng95` | `validating` (PR `#1129`; note-claiming `34,703 B` on `e3c7bd27`, `-2 B` second startup stream — already behind `8cab5639`) | `2,753` *(note-claimed)* | `34,703` *(note-claimed)* | `184,750,737,295` *(note-implied)* | `2026-12-27T06:45:16.012Z` *(created)* |
| [`1550a183-44ec-4d82-bc2a-6423107e6615`](https://api.yukon.org/api/submissions/1550a183-44ec-4d82-bc2a-6423107e6615) | `hashsmasher420` | `validating` (PR `#1130`; claims `31,920 B`, `-633 B` vs `8cab5639`, breaking `32 KB` via note-reported `SG-6..8` + `VF-5..7`) | `2,753` *(claimed)* | `31,920` *(claimed)* | `184,750,734,512` *(claimed)* | `2026-12-27T07:15:52.678Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 023's pending OpenTimestamps anchor (`eda995ac...`) was upgraded into Bitcoin at block **`981795`** (`08b119a3...`, `31` confirmations against tip `981825`, heights `981795, 981797, 981803`, `quality: bitcoin`, `time_state: verified`, commit `e83a91e3`, CI run `52097056233` green). Added case study [`submissions/8cab5639.md`](submissions/8cab5639.md) (`154 -> 155` studies, `200 -> 201` lineage nodes), updated [`submissions/e3c7bd27.md`](submissions/e3c7bd27.md) to former `#1` while clearing all three deferred edition-023 polish items (linked `submissions/9261ebb4.md` from `e3c7bd27.md`, noted `e3c7bd27`'s `-50 B` source-tree archive delta in `data/submissions.json`, and clarified subsumed edition-022 attribution counts in `COMMONS.md`), verified `702/702` public credits (`699/699` decided rows rendered across outcome pages; `104/104` failed logs read including `e2e8cce5`), and refreshed `yukon attribution show` on all `5` new or status-changed submissions plus `6a8e328b`. See the [evidence notes](COMMONS.md#edition-024-capture) for capture and attribution details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-024) (pinned wiki tag: `wiki-024`, paired store tag: `edition-024`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (379 rows)](data/frontier.json) · [Submission Lineage (201 nodes)](data/submissions.json) · [Unaccepted Submissions (702 rows)](data/unaccepted.json) · [Submission Credits (702 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `155` [`submissions/`](submissions/8cab5639.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
