---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 026

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 382 accepted submissions in chronological evaluation order. The best promoted record at capture is [`79c81406-4c86-4bcf-9acb-2ae95c3af26b`](submissions/79c81406.md) (`hashsmasher420`, `S = 2,753 B`, **`A = 29,646 B`** — first promoted `S = 2,753 B` entry below `30,000 B` [`30 KB`], score `184,750,732,238`, `-1,142 B` / `-3.71%` vs [`bc540636`](submissions/bc540636.md) and `-2,274 B` / `-7.12%` vs edition-025 leader [`1550a183`](submissions/1550a183.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `18` `lean-error` failures, and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-28T18:17:41Z` · 382 accepted submissions · 706 not accepted (`2` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 025

Since [edition 025](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-025) (`1550a183` at `S = 2,753 B, A = 31,920 B`), three consecutive `S = 2,753 B` promotions drove `#1` below `30,000 B` (`30 KB`): **`9488b0b0`** (`31,918 B`, `-2 B`), **`bc540636`** (`30,788 B`, `-1,130 B`), and new `#1` **`79c81406`** (**`29,646 B`**, `-1,142 B` vs `bc540636` / `-2,274 B` vs `1550a183`). One bytecode-VM contender (**`4ffbf1f2`**, official `31,365 B`) settled as `rejected` (`not-better-than-best`), two verify-disk-trim attempts (**`424612ff`**, **`1c6d506b`**) failed at `Benchmark`, and `2` submission(s) are validating at capture (`1,088` public submissions: `382` accepted [`+3`], `224` rejected [`+1`], `374` cancelled [`+0`], `106` failed [`+2`], `2` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`79c81406-4c86-4bcf-9acb-2ae95c3af26b`](submissions/79c81406.md) | `hashsmasher420` | **`accepted` / `promoted` (`#1`)** — `contractCommit = promotedSourceRef` `750c486e`, `-1,142 B` vs `bc540636` (`-2,274 B` vs `1550a183`, first `< 30,000 B` / `< 30 KB` `S = 2,753 B`); note-reported `2,836 KG + 18,312 SG + 8,498 VF` (`KG-5K2` + `SG-12c` + `VF-10a`, `1,184` cycles spare) | **`2,753`** | **`29,646`** | **`184,750,732,238`** | `2026-12-28T12:10:52.661Z` *(promoted)* |
| [`bc540636-1073-4de1-9760-15dc3b4dd6ea`](submissions/bc540636.md) | `hashsmasher420` | **`accepted` / `promoted`** (former `#1`) — `contractCommit` `e313374e`, `promotedSourceRef` `d7849d8e`, `-1,130 B` vs `9488b0b0` (`-1,132 B` vs `1550a183`); note-reported `2,856 KG + 19,010 SG + 8,922 VF` (`KG-1..4` + `SG-9..11` + `VF-8..9`, `300` cycles spare) | `2,753` | `30,788` | `184,750,733,380` | `2026-12-28T02:28:30.383Z` *(promoted)* |
| [`9488b0b0-b10b-4a9a-88c8-7ce54e728419`](submissions/9488b0b0.md) | `h0ng95` | **`accepted` / `promoted`** (former `#1`) — `contractCommit = promotedSourceRef` `371410d9`, `-2 B` vs `1550a183` (second signer table destination `0xfffc78 -> 0xfffc70`, signer data `1,558 -> 1,556 B`) | `2,753` | `31,918` | `184,750,734,510` | `2026-12-28T02:09:08.433Z` *(promoted)* |
| [`4ffbf1f2-89b2-4f80-af6e-f127893aa111`](https://api.yukon.org/api/submissions/4ffbf1f2-89b2-4f80-af6e-f127893aa111) | `sean-regents` | **`rejected`** (`not-better-than-best`, `contractCommit` `4e34c80a`) — verified cleanly (`SignVm v2` bytecode-VM signer `19,020 B` + `9,297 B` VF + `3,048 B` KG) behind `bc540636`'s `30,788 B` | `2,753` *(official)* | `31,365` *(official)* | `184,750,733,957` *(official)* | `2026-12-28T08:24:48.346Z` *(rejected)* |
| [`424612ff-c48a-448f-90bf-709f6a195096`](https://api.yukon.org/api/submissions/424612ff-c48a-448f-90bf-709f6a195096) | `Phoenix0075` | **`failed`** at `Benchmark` (run `52260464365`, `lean-error`) — verify disk trim `30,788 -> 30,783 B` | `—` | `—` | `—` | `2026-12-28T09:41:48.522Z` *(failed)* |
| [`1c6d506b-600c-4854-9fa1-2ddaa1fed05a`](https://api.yukon.org/api/submissions/1c6d506b-600c-4854-9fa1-2ddaa1fed05a) | `Phoenix0075` | **`failed`** at `Benchmark` (run `52268970752`, `lean-error`) — verify disk trim `30,788 -> 30,787 B` | `—` | `—` | `—` | `2026-12-28T10:04:55.122Z` *(failed)* |
| [`4414d5d3-c569-4b7e-b095-4333cd5919bb`](https://api.yukon.org/api/submissions/4414d5d3-c569-4b7e-b095-4333cd5919bb) | `h0ng95` | **`validating`** — validating at capture (short-copy decoder `-6 B` signer attempt on top of `79c81406`) | `—` | `—` | `—` | `2026-12-28T14:18:39.988Z` *(created)* |
| [`2901acee-9242-47ff-9b48-1e81255ccaba`](https://api.yukon.org/api/submissions/2901acee-9242-47ff-9b48-1e81255ccaba) | `hashsmasher420` | **`validating`** — validating at capture (Wave 5N-4a signer code compaction, note-claiming `29,546 B` on top of `79c81406`) | `—` | `—` | `—` | `2026-12-28T17:55:51.830Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 025's pending OpenTimestamps anchor (`59d52ae5...`) was upgraded into Bitcoin at block **`981876`** (`de82e6ad...`, `21` confirmations, heights `981877, 981877, 981876`, `quality: bitcoin`, `time_state: verified`, commit `43d5cd20`, CI run `52182920084` green). Added case studies [`submissions/9488b0b0.md`](submissions/9488b0b0.md), [`submissions/bc540636.md`](submissions/bc540636.md), and [`submissions/79c81406.md`](submissions/79c81406.md) (`156 -> 159` studies, `202 -> 205` lineage nodes), updated [`submissions/1550a183.md`](submissions/1550a183.md) to former `#1`, cleared both deferred edition-025 polish items (explicit decimal-byte phrasing `< 30,000 B` / `< 32,000 B` alongside `30 KB` / `32 KB`, and mirrored `data/leads.json`'s `debug.skipKernelTC` vs Comparator replay clarification onto both `leads/s2754-*.md` files), audited `2` new failed CI run logs (`106/106` total read), verified `706/706` public credits, and refreshed `yukon attribution show` on all new/status-changed submissions plus re-checks (`1550a183`, `6a8e328b`), advancing cumulative unique non-404 attribution records `491 -> 498`. See the [evidence notes](COMMONS.md#edition-026-capture) for capture and attribution details.
## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-026) (pinned wiki tag: `wiki-026`, paired store tag: `edition-026`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (383 rows)](data/frontier.json) · [Submission Lineage (205 nodes)](data/submissions.json) · [Unaccepted Submissions (706 rows)](data/unaccepted.json) · [Submission Credits (706 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `159` [`submissions/`](submissions/79c81406.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
