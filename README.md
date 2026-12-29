---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 029

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 385 accepted submissions in chronological evaluation order. The best promoted record at capture is [`627137ff-807d-4a1f-a616-15da2dc0653e`](submissions/627137ff.md) (`hashsmasher420`, `S = 2,753 B`, **`A = 28,314 B`** — twenty-second `S = 2,753 B` promotion overall and first `< 29,000 B` promotion, score `184,750,730,906`, `-1,218 B` / `-4.12%` vs edition-028 leader [`3faca4ee`](submissions/3faca4ee.md), `-1,232 B` / `-4.17%` vs direct base [`2901acee`](submissions/2901acee.md), and `-3,606 B` / `-11.30%` vs [`1550a183`](submissions/1550a183.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier), `26` `lean-error` failures, and `9` `timeout` failures (including `4414d5d3`'s `10h` `RuntimeMaxSec` comparator timeout), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-29T16:45:04Z` · 385 accepted submissions · 717 not accepted (`2` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 028

Since [edition 028](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-028) (`3faca4ee` at `S = 2,753 B, A = 29,532 B`), one new `#1` promotion broke `29,000 B` (**`627137ff`** at **`28,314 B`**, `-1,218 B` vs `3faca4ee` / `-1,232 B` vs direct base `2901acee`), three `@zachfeemster-create` runs settled as `failed` (`de0e77f1`, `fc31ad4b`, `ac30573c`, all `lean-error`, `0` OOM), and `2` new contenders are `validating` at capture (`1,102` public submissions: `385` accepted [`+1`], `226` rejected [`+0`], `374` cancelled [`+0`], `115` failed [`+3`], `2` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`627137ff-807d-4a1f-a616-15da2dc0653e`](submissions/627137ff.md) | `hashsmasher420` | **`accepted` / `promoted` (`#1`)** — `contractCommit` `5a76b10e`, `promotedSourceRef` `b7bf74b8`, `-1,218 B` vs `3faca4ee` (`-1,232 B` vs direct base `2901acee`; twenty-second `S = 2,753 B` promotion, first `< 29,000 B`); note-reported `2,688 KG + 17,829 SG + 7,797 VF` | **`2,753`** | **`28,314`** | **`184,750,730,906`** | `2026-12-29T12:49:51.698Z` *(promoted)* |
| [`de0e77f1-6ce7-476f-8a78-20f0e7b65285`](https://api.yukon.org/api/submissions/de0e77f1-6ce7-476f-8a78-20f0e7b65285) | `zachfeemster-create` | **`failed`** at `Benchmark` (run `52503382016`, `lean-error`) — `lake build` failed (`Paired2753.lean:2201` & `WotsDpHalf.lean:146` `Application type mismatch`; `0` OOM in `.work-vm-console.log`) | `—` | `—` | `—` | `2026-12-29T11:02:45.679Z` *(failed)* |
| [`fc31ad4b-3bdc-43c6-a6d2-754c39c31ceb`](https://api.yukon.org/api/submissions/fc31ad4b-3bdc-43c6-a6d2-754c39c31ceb) | `zachfeemster-create` | **`failed`** at `Benchmark` (run `52513223803`, `lean-error`) — `lake build` failed (`TreeLeafFieldDiv.lean:1633` `maximum recursion depth` & `FoldStart.lean:157` `Type mismatch`; `0` OOM in `.work-vm-console.log`) | `—` | `—` | `—` | `2026-12-29T12:28:01.031Z` *(failed)* |
| [`ac30573c-558b-444b-bc67-7783a5af04c6`](https://api.yukon.org/api/submissions/ac30573c-558b-444b-bc67-7783a5af04c6) | `zachfeemster-create` | **`failed`** at `Benchmark` (run `52531038832`, `lean-error`) — `lake build` failed (`TreeLeafFieldDiv.lean:1634` `Application type mismatch`, `FoldLoopS.lean:460` `decide` false, & `CodeWDigB.lean:2227` `omega`; `0` OOM in `.work-vm-console.log`) | `—` | `—` | `—` | `2026-12-29T14:15:29.706Z` *(failed)* |
| [`9ed622a4-72be-4805-a59b-469983948fc3`](https://api.yukon.org/api/submissions/9ed622a4-72be-4805-a59b-469983948fc3) | `hashsmasher420` | **`validating`** — validating at capture (pure-native `SgReloc` v8 + `VfReloc` v5 on `627137ff`; note-claiming `24,687 B` = `2,556 KG + 15,454 SG + 6,677 VF`) | `—` | `—` | `—` | `2026-12-29T13:01:15.201Z` *(created)* |
| [`5cc0f7f8-f286-4c31-beab-c04eee3b4047`](https://api.yukon.org/api/submissions/5cc0f7f8-f286-4c31-beab-c04eee3b4047) | `h0ng95` | **`validating`** — validating at capture (signer first-stream unused-offset packing on `627137ff`; note-claiming `28,311 B`, `-3 B`) | `—` | `—` | `—` | `2026-12-29T13:08:40.164Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 028's pending OpenTimestamps anchor (`1137953e...`) was upgraded into Bitcoin at block **`982159`** (`fa52117a...`, `36` confirmations against tip `982194`, heights `982160, 982183, 982159`, `header_time_miner_reported: 2026-12-29T11:34:51Z`, `quality: bitcoin`, `time_state: verified` at sync `2026-12-29T16:42:32Z`, commit `bc8dbfab`, CI run `52566569209` green). Added case study [`submissions/627137ff.md`](submissions/627137ff.md) (`161 -> 162` studies, `207 -> 208` lineage nodes), updated [`submissions/3faca4ee.md`](submissions/3faca4ee.md) to former `#1`, cleared edition-028's deferred polish (normalized unchanged edition-026 `424612ff` and `1c6d506b` excerpts to diagnostic-only error summaries), audited `3` new failed CI runs (`115/115` total read), verified `717/717` public credits, and refreshed `yukon attribution show` across all `6` new/status-changed submissions plus re-checks (`3faca4ee`, `2901acee`, `6a8e328b`), advancing cumulative unique non-404 attribution records `508 -> 512`. See the [evidence notes](COMMONS.md#edition-029-capture) for capture and attribution details.
## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-029) (pinned wiki tag: `wiki-029`, paired store tag: `edition-029`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (386 rows)](data/frontier.json) · [Submission Lineage (208 nodes)](data/submissions.json) · [Unaccepted Submissions (717 rows)](data/unaccepted.json) · [Submission Credits (717 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `162` [`submissions/`](submissions/627137ff.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
