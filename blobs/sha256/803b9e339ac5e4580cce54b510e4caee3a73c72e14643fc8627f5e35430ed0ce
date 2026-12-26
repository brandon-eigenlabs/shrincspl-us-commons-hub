---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 019

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) include the baseline and all 374 accepted submissions. The best promoted record at capture remains [`20b26a0a-7a97-4a8f-ad2f-272cd0a1476c`](submissions/20b26a0a.md) (`jackylee0424`, `S = 2,753 B`, `A = 44,552 B`, score `184,750,747,144`, `-1,084 B` vs previous leader [`0816116c`](submissions/0816116c.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `36` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`19` inside `comparator` at `~25.0 GB` `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `14` `lean-error` failures (including two Lake-green Comparator default-kernel replay mismatches), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-26T04:46:30Z` · 374 accepted submissions · 694 not accepted (`2` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 018

Since [edition 018](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-018) (`20b26a0a` promoted `#1` at `S = 2,753 B, A = 44,552 B`), all three validating contenders resolved without a promotion and three newer entries arrived (`1,068` public submissions: `374` accepted, `219` rejected [`+1`], `373` cancelled [`+1`], `100` failed [`+2`], `2` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Official / Claimed Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`0cbba71d-debc-4fec-9b8d-6bddddb062a6`](https://api.yukon.org/api/submissions/0cbba71d-debc-4fec-9b8d-6bddddb062a6) | `RKursatV` | `rejected` (`not-better-than-best`, PR `#1113`, `contractCommit` `6ef77903`; verified `+50 B` behind `20b26a0a`) | `2,753` | `44,602` | `184,750,747,194` | `2026-12-26T01:56:43.500Z` *(decided)* |
| [`ef3a64d3-f849-42dc-8a9f-6700dd02becc`](https://api.yukon.org/api/submissions/ef3a64d3-f849-42dc-8a9f-6700dd02becc) | `sean-regents` | `failed` (`Benchmark`, `out-of-memory`, PR `#1114`, run `51830095873`, job `160236686996`, artifact `17880589914`: `comparator` killed by `24 GiB` cgroup OOM at `24,996,724 kB` `anon-rss` after `3,901` Lake jobs built) | `2,753` *(note)* | `44,080` *(note)* | `184,750,746,672` *(note)* | `2026-12-26T00:20:03.225Z` *(decided)* |
| [`7e07f3ca-9017-4d10-9fd6-4f87fbb89a91`](https://api.yukon.org/api/submissions/7e07f3ca-9017-4d10-9fd6-4f87fbb89a91) | `jackylee0424` | `failed` (`Benchmark`, `lean-error`, PR `#1115`, run `51847992541`, job `160293938990`, artifact `17878429759`: Comparator Lean default-kernel replay rejected `Survive.verifyCore_at._proof_1_1` with `(kernel) application type mismatch` after `3,902` Lake jobs built) | `2,753` *(claimed)* | `43,832` *(claimed)* | `184,750,746,424` *(claimed)* | `2026-12-25T23:35:45.055Z` *(decided)* |
| [`e94c1d73-4d5a-40e4-adb2-0679395a141c`](https://api.yukon.org/api/submissions/e94c1d73-4d5a-40e4-adb2-0679395a141c) | `hashsmasher420` | `cancelled` (`cancelled by submitter`, PR `#1117`) | `2,753` *(claimed)* | `42,444` *(claimed)* | `184,750,745,036` *(claimed)* | `2026-12-26T04:44:50.858Z` *(decided)* |
| [`d4bb1660-951a-4232-abc6-678ff3e655cd`](https://api.yukon.org/api/submissions/d4bb1660-951a-4232-abc6-678ff3e655cd) | `newjordan` | `validating` (PR `#1116`; `claimedScore` unset on API; note claims `44,240 B`) | `2,753` *(note)* | `44,240` *(note)* | `184,750,746,832` *(note)* | `2026-12-26T00:02:28.008Z` *(created)* |
| [`26b7163b-18fc-4810-8a71-72f6783dc8f3`](https://api.yukon.org/api/submissions/26b7163b-18fc-4810-8a71-72f6783dc8f3) | `hashsmasher420` | `validating` (PR `#1118`; note claims `36,805 B`) | `2,753` *(claimed)* | `36,805` *(claimed)* | `184,750,739,397` *(claimed)* | `2026-12-26T04:45:15.182Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 018's pending OpenTimestamps anchor (`13e1fa16...`) was upgraded into Bitcoin at block **`981614`** (`95b9e924...`, `28` confirmations, `quality: bitcoin`, `time_state: verified`, commit `7e01ccdc`, CI run `51898276932` green). All three deferred edition 018 polish notes are cleared (reclassification parenthetical for `acdc275d` added to historical item 26 in `overview/01-frontier-chronicle.md` and the retained edition 016 paragraph of `data/leads.json`, explicit submitter-reported qualifier added to component-reuse wording in `leads/s2754-under-60kb-compression.md`, and `build_negatives.py`'s conditional undecided-row branch renders the `2` live validating rows accurately). See the [evidence notes](COMMONS.md#edition-019-capture) for capture and log-review details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-019) (pinned wiki tag: `wiki-019`, paired store tag: `edition-019`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (375 rows)](data/frontier.json) · [Submission Lineage (197 nodes)](data/submissions.json) · [Unaccepted Submissions (694 rows)](data/unaccepted.json) · [Submission Credits (694 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `151` [`submissions/`](submissions/20b26a0a.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
