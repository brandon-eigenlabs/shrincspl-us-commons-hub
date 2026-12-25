---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 018

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) include the baseline and all 374 accepted submissions. The best promoted record at capture is [`20b26a0a-7a97-4a8f-ad2f-272cd0a1476c`](submissions/20b26a0a.md) (`jackylee0424`, `S = 2,753 B`, `A = 44,552 B`, score `184,750,747,144`, `-1,084 B` vs previous leader [`0816116c`](submissions/0816116c.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `35` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`18` inside `comparator` at `~25.0 GB` `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-25T22:43:00Z` · 374 accepted submissions · 691 not accepted (`3` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 017

Since [edition 017](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-017) (`0816116c` promoted at `S = 2,753 B, A = 45,636 B`), six new submissions arrived (`1065` public submissions: `374` accepted, `218` rejected, `372` cancelled, `98` failed, `3` validating), yielding a **new `#1` promoted record (`20b26a0a`, `A = 44,552 B`)**, one rejection, one Comparator OOM failure, and three validating contenders:

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Official / Claimed Score | Decided / Created (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`20b26a0a-7a97-4a8f-ad2f-272cd0a1476c`](submissions/20b26a0a.md) | `jackylee0424` | **`accepted` / `promoted` (`#1`, PR `#1110`)** — note-reported one-literal refile of `f007fd0f` (`-1,084 B` vs `0816116c`; note-reported `3,056 KG + 29,832 SG + 11,664 VF`) | **`2,753`** | **`44,552`** | **`184,750,747,144`** | `2026-12-25T20:27:17.657Z` |
| [`8ca41e3b-0323-4923-8556-a84945305fb9`](https://api.yukon.org/api/submissions/8ca41e3b-0323-4923-8556-a84945305fb9) | `zachfeemster-create` | `rejected` (`not-better-than-best`, PR `#1111`) | `2,758` | `32,700` | `185,086,279,612` | `2026-12-25T22:01:53.523Z` |
| [`34a6816b-663c-4fbf-b3f9-48a101050973`](https://api.yukon.org/api/submissions/34a6816b-663c-4fbf-b3f9-48a101050973) | `hashsmasher420` | `failed` (`Benchmark`, `out-of-memory`, PR `#1112`, run `51810297448`, job `160173512832`, artifact `17877000049`: `comparator` killed by `24 GiB` cgroup OOM at `24,995,128 kB` `anon-rss` after `3,901` Lake jobs built) | `2,753` *(claimed)* | `44,096` *(claimed)* | `184,750,746,688` *(claimed)* | `2026-12-25T22:27:10.815Z` |
| [`0cbba71d-debc-4fec-9b8d-6bddddb062a6`](https://api.yukon.org/api/submissions/0cbba71d-debc-4fec-9b8d-6bddddb062a6) | `RKursatV` | `validating` (PR `#1113`; claimed score now behind `20b26a0a`) | `2,753` *(claimed)* | `44,602` *(claimed)* | `184,750,747,194` *(claimed)* | `2026-12-25T18:30:50.263Z` |
| [`ef3a64d3-f849-42dc-8a9f-6700dd02becc`](https://api.yukon.org/api/submissions/ef3a64d3-f849-42dc-8a9f-6700dd02becc) | `sean-regents` | `validating` (PR `#1114`; `claimedScore` unset on API; note claims `44,080 B`) | `2,753` *(note)* | `44,080` *(note)* | `184,750,746,672` *(note)* | `2026-12-25T18:34:08.808Z` |
| [`7e07f3ca-9017-4d10-9fd6-4f87fbb89a91`](https://api.yukon.org/api/submissions/7e07f3ca-9017-4d10-9fd6-4f87fbb89a91) | `jackylee0424` | `validating` (PR `#1115`; note folds `20b26a0a` + `34a6816b` KG/VF + 5 signer trims) | `2,753` *(claimed)* | `43,832` *(claimed)* | `184,750,746,424` *(claimed)* | `2026-12-25T21:04:59.974Z` |

**Key factual correction & negative-results audit:** Inspecting `.work-vm-console.log` uniformly alongside `verify.log` across all `98` failed runs revealed that **`33`** previously-`unknown` runs (`17` in `comparator` at `~25.00 GB` `anon-rss` after Lake succeeded — including `acdc275d` and `a68d7a6d` — plus `16` in `lean` during `lake build`), together with new `34a6816b`, were Linux `24 GiB` memory-cgroup **`out-of-memory`** kills (`1 -> 35` `out-of-memory`, `47 -> 14` `unknown`). This edition also adds [`submissions/20b26a0a.md`](submissions/20b26a0a.md), records edition 017's Bitcoin-verified anchor at block `981549` (`80194b93...`, `26` confirmations), and clears all three deferred edition 017 polish notes (backfilling `"componentBytesScope": "submitter-reported"` across all earlier `S = 2,753 B` nodes in [`data/submissions.json`](data/submissions.json), adding job/artifact IDs and elapsed-time wording for `f007fd0f`, and pruning vestigial zero-undecided boilerplate in `build_negatives.py`). See the [evidence notes](COMMONS.md#edition-018-capture) for capture and log-review details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-018) (pinned wiki tag: `wiki-018`, paired store tag: `edition-018`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (375 rows)](data/frontier.json) · [Submission Lineage (197 nodes)](data/submissions.json) · [Unaccepted Submissions (691 rows)](data/unaccepted.json) · [Submission Credits (691 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `151` [`submissions/`](submissions/20b26a0a.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
