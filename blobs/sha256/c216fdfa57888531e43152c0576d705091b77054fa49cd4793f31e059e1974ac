---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 023

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 377 accepted submissions in chronological evaluation order. The best promoted record at capture is [`e3c7bd27-def1-46c6-af67-79589c0eabda`](submissions/e3c7bd27.md) (`jackylee0424`, `S = 2,753 B`, `A = 34,705 B`, score `184,750,737,297`, `-8 B` / `-0.023%` vs direct source and previous leader [`5bdb7777`](submissions/5bdb7777.md) and `-9,535 B` / `-21.55%` vs [`d4bb1660`](submissions/d4bb1660.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `15` `lean-error` failures (including three Lake-green Comparator default-kernel replay mismatches), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-27T04:43:22Z` · 377 accepted submissions · 699 not accepted (`1` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 022

Since [edition 022](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-022) (`5bdb7777` at `S = 2,753 B, A = 34,713 B`), **`e3c7bd27`** verified and promoted `#1` at official **`A = 34,705 B`** (`-8 B`), two `d4bb1660`-based contenders (`54943224`, `eeaa3342`) verified cleanly then settled as `rejected` (`score did not improve current best`), and `8cab5639` remains the sole validating contender (`1,076` public submissions: `377` accepted [`+1`], `221` rejected [`+2`], `374` cancelled [`+0`], `103` failed [`+0`], `1` validating [`-3`]):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`e3c7bd27-def1-46c6-af67-79589c0eabda`](submissions/e3c7bd27.md) | `jackylee0424` | **`accepted` / `promoted` (`#1`)** — PR `#1124`, `contractCommit` `734ef82a`, `promotedSourceRef` `04aa2e35`, `-8 B` vs direct source `5bdb7777`; note-reported `3,048 KG + 22,344 SG + 9,313 VF` (two trailing NOPs removed in `HtSignStep.moved2Head`) | **`2,753`** | **`34,705`** | **`184,750,737,297`** | `2026-12-27T03:35:41.217Z` *(promoted)* |
| [`54943224-6e27-4d78-ac59-e12e4b75f499`](https://api.yukon.org/api/submissions/54943224-6e27-4d78-ac59-e12e4b75f499) | `terrapinelf` | **`rejected`** (`score did not improve current best`) — PR `#1123`, `contractCommit` `ec27c6ef`; officially `verified: true` (`-52 B` vs `d4bb1660`), landed after `5bdb7777` promoted `34,713 B` | `2,753` *(official)* | `44,188` *(official)* | `184,750,746,780` *(official)* | `2026-12-27T01:59:15.725Z` *(decided)* |
| [`eeaa3342-d6f6-4d80-a116-5bdb1c69593a`](https://api.yukon.org/api/submissions/eeaa3342-d6f6-4d80-a116-5bdb1c69593a) | `newjordan` | **`rejected`** (`score did not improve current best`) — PR `#1125`, `contractCommit` `73aa1577`; officially `verified: true` (`-480 B` vs `d4bb1660`), landed after `5bdb7777` promoted `34,713 B` | `2,753` *(official)* | `43,760` *(official)* | `184,750,746,352` *(official)* | `2026-12-27T02:42:14.492Z` *(decided)* |
| [`8cab5639-7109-42c8-a9a7-590564ccfdbc`](https://api.yukon.org/api/submissions/8cab5639-7109-42c8-a9a7-590564ccfdbc) | `hashsmasher420` | `validating` (PR `#1126`; claims `32,553 B`, `-2,152 B` vs `e3c7bd27` via note-reported `SG-5` signer + `VF-4` verifier) | `2,753` *(claimed)* | `32,553` *(claimed)* | `184,750,735,145` *(claimed)* | `2026-12-26T21:59:52.607Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 022's pending OpenTimestamps anchor (`249d2644...`) was upgraded into Bitcoin at block **`981756`** (`f81f4e41...`, `36` confirmations, `quality: bitcoin`, `time_state: verified`, commit `b4b0784e`, CI run `52058564523` green). Added case study [`submissions/e3c7bd27.md`](submissions/e3c7bd27.md) (`153 -> 154` studies, `199 -> 200` lineage nodes), updated [`submissions/5bdb7777.md`](submissions/5bdb7777.md) to former `#1` while clearing both deferred edition-022 polish items (`s54KgData` inside `vmKgData` and verifier `-128 B` data / `+44 B` code = `net -84 B`), verified `699/699` public credits (`698/698` decided rows rendered across outcome pages; `103/103` failed logs preserved with `0` new failures), and refreshed `yukon attribution show` on all `3` newly settled submissions (`e3c7bd27`, `54943224`, `eeaa3342`). See the [evidence notes](COMMONS.md#edition-023-capture) for capture and attribution details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-023) (pinned wiki tag: `wiki-023`, paired store tag: `edition-023`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (378 rows)](data/frontier.json) · [Submission Lineage (200 nodes)](data/submissions.json) · [Unaccepted Submissions (699 rows)](data/unaccepted.json) · [Submission Credits (699 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `154` [`submissions/`](submissions/e3c7bd27.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
