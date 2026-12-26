---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 020

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) include the baseline and all 375 accepted submissions. The best promoted record at capture is [`d4bb1660-951a-4232-abc6-678ff3e655cd`](submissions/d4bb1660.md) (`newjordan`, `S = 2,753 B`, `A = 44,240 B`, score `184,750,746,832`, `-312 B` vs previous leader [`20b26a0a`](submissions/20b26a0a.md) and `-1,396 B` vs direct base [`0816116c`](submissions/0816116c.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `36` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`19` inside `comparator` at `~25.0 GB` `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `14` `lean-error` failures (including two Lake-green Comparator default-kernel replay mismatches), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-26T10:44:00Z` · 375 accepted submissions · 695 not accepted (`2` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 019

Since [edition 019](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-019) (`20b26a0a` promoted `#1` at `S = 2,753 B, A = 44,552 B`), validating contender [`d4bb1660`](submissions/d4bb1660.md) promoted as the new `#1` leader (`-312 B`), one new entry was cancelled by its submitter, and one new entry entered validation (`1,070` public submissions: `375` accepted [`+1`], `219` rejected [`+0`], `374` cancelled [`+1`], `100` failed [`+0`], `2` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Official / Claimed Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`d4bb1660-951a-4232-abc6-678ff3e655cd`](submissions/d4bb1660.md) | `newjordan` | **`accepted` / `promoted` (`#1`)** (PR `#1116`, `contractCommit` `23a85bd2`; `-312 B` vs `20b26a0a`, `-1,396 B` vs direct base `0816116c`) | `2,753` | `44,240` | `184,750,746,832` | `2026-12-26T07:31:18.688Z` *(scored)* / `2026-12-26T07:31:27.509Z` *(promoted)* |
| [`6a8e328b-2fca-412a-ba26-154820487a9e`](https://api.yukon.org/api/submissions/6a8e328b-2fca-412a-ba26-154820487a9e) | `Marc441-hash` | `cancelled` (`cancelled by submitter`, PR `#1119`) | `2,753` *(claimed)* | `44,668` *(claimed)* | `184,750,747,260` *(claimed)* | `2026-12-26T07:20:26.990Z` *(decided)* |
| [`26b7163b-18fc-4810-8a71-72f6783dc8f3`](https://api.yukon.org/api/submissions/26b7163b-18fc-4810-8a71-72f6783dc8f3) | `hashsmasher420` | `validating` (PR `#1118`; note claims `36,805 B`) | `2,753` *(claimed)* | `36,805` *(claimed)* | `184,750,739,397` *(claimed)* | `2026-12-26T04:45:15.182Z` *(created)* |
| [`2c7aa6c6-cbf2-4817-89e1-9093125fecb7`](https://api.yukon.org/api/submissions/2c7aa6c6-cbf2-4817-89e1-9093125fecb7) | `Marc441-hash` | `validating` (PR `#1120`; already overtaken by `d4bb1660`'s `44,240 B`) | `2,753` *(claimed)* | `44,492` *(claimed)* | `184,750,747,084` *(claimed)* | `2026-12-26T07:20:32.042Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 019's pending OpenTimestamps anchor (`d0d0ae3d...`) was upgraded into Bitcoin at block **`981649`** (`25734039...`, `28` confirmations, `quality: bitcoin`, `time_state: verified`, commit `ae1091b0`, CI run `51936292420` green). Added new `#1` case study [`submissions/d4bb1660.md`](submissions/d4bb1660.md), updated [`submissions/20b26a0a.md`](submissions/20b26a0a.md) to former leader, updated `data/leads.json` test protocols to `d4bb1660`, and cleared edition 019's attribution-visibility clarification in `COMMONS.md` (noting that `yukon-commons-unaccepted/1` sets `additionalProperties: false` on rows, so per-row log-source metadata remains in private `runlog-labels.json` and `COMMONS.md`). See the [evidence notes](COMMONS.md#edition-020-capture) for capture and attribution details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-020) (pinned wiki tag: `wiki-020`, paired store tag: `edition-020`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (376 rows)](data/frontier.json) · [Submission Lineage (198 nodes)](data/submissions.json) · [Unaccepted Submissions (695 rows)](data/unaccepted.json) · [Submission Credits (695 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `152` [`submissions/`](submissions/d4bb1660.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
