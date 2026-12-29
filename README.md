---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 027

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 383 accepted submissions in chronological evaluation order. The best promoted record at capture is [`2901acee-9242-47ff-9b48-1e81255ccaba`](submissions/2901acee.md) (`hashsmasher420`, `S = 2,753 B`, **`A = 29,546 B`** — twentieth `S = 2,753 B` promotion overall, score `184,750,732,138`, `-100 B` / `-0.34%` vs edition-026 leader [`79c81406`](submissions/79c81406.md) and `-2,374 B` / `-7.44%` vs [`1550a183`](submissions/1550a183.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) `18` `lean-error` failures, and `9` `timeout` failures (including `4414d5d3`'s `10h` `RuntimeMaxSec` comparator timeout), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-29T04:45:18Z` · 383 accepted submissions · 709 not accepted (`4` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 026

Since [edition 026](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-026) (`79c81406` at `S = 2,753 B, A = 29,646 B`), one new `#1` promotion landed (**`2901acee`** at **`29,546 B`**, `-100 B` vs `79c81406`), one previously validating contender (**`4414d5d3`**) settled as `failed` via a `10h` (`36,000 s`) comparator wall-clock `timeout`, and `4` new `S = 2,753 B` contenders are `validating` at capture (`1,092` public submissions: `383` accepted [`+1`], `224` rejected [`+0`], `374` cancelled [`+0`], `107` failed [`+1`], `4` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`2901acee-9242-47ff-9b48-1e81255ccaba`](submissions/2901acee.md) | `hashsmasher420` | **`accepted` / `promoted` (`#1`)** — `contractCommit = promotedSourceRef` `5b5a9ff2`, `-100 B` vs `79c81406` (`-2,374 B` vs `1550a183`; twentieth `S = 2,753 B` promotion); note-reported `2,836 KG + 18,212 SG + 8,498 VF` (`SG-12d` `-25w`) | **`2,753`** | **`29,546`** | **`184,750,732,138`** | `2026-12-29T03:48:20.174Z` *(promoted)* |
| [`4414d5d3-c569-4b7e-b095-4333cd5919bb`](https://api.yukon.org/api/submissions/4414d5d3-c569-4b7e-b095-4333cd5919bb) | `h0ng95` | **`failed`** at `Benchmark` (run `52313671938`, `timeout`) — `3,899`-job Lake build completed cleanly (`0` OOM in `.work-vm-console.log`), `Benchmark` step ran `10h 00m 12s` hitting `36,000 s` `RuntimeMaxSec` | `—` | `—` | `—` | `2026-12-29T00:22:55.638Z` *(failed)* |
| [`b595db19-8beb-4fc5-b7be-e8fcf85fb525`](https://api.yukon.org/api/submissions/b595db19-8beb-4fc5-b7be-e8fcf85fb525) | `Truemachinery` | **`validating`** — validating at capture (keygen VM `vmKgData` `2,240 -> 2,176 B`, `-64 B` on `79c81406`; note-claiming `29,582 B`, score `184,750,732,174`) | `—` | `—` | `—` | `2026-12-28T19:00:50.791Z` *(created)* |
| [`3faca4ee-3b9a-4cba-a5da-6014a65c81cf`](https://api.yukon.org/api/submissions/3faca4ee-3b9a-4cba-a5da-6014a65c81cf) | `jackylee0424` | **`validating`** — validating at capture (6-bit short-copy LZ + 2-NOP relink on `2901acee`; note-claiming `29,532 B`, score `184,750,732,124`) | `—` | `—` | `—` | `2026-12-28T21:46:34.896Z` *(created)* |
| [`d4962e2f-c816-4b53-9b37-5017b8b8e3d6`](https://api.yukon.org/api/submissions/d4962e2f-c816-4b53-9b37-5017b8b8e3d6) | `newjordan` | **`validating`** — validating at capture (signer data compaction on `79c81406`; note-reporting `29,619 B` = `2,836 KG + 18,285 SG + 8,498 VF`) | `—` | `—` | `—` | `2026-12-28T23:42:37.092Z` *(created)* |
| [`627137ff-807d-4a1f-a616-15da2dc0653e`](https://api.yukon.org/api/submissions/627137ff-807d-4a1f-a616-15da2dc0653e) | `hashsmasher420` | **`validating`** — validating at capture (Wave 5O-3 Stage B + 5N-5b + 5K-3 on `2901acee`; note-reporting `28,314 B` = `2,688 KG + 17,829 SG + 7,797 VF`) | `—` | `—` | `—` | `2026-12-29T04:04:35.339Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 026's pending OpenTimestamps anchor (`92bbd856...`) was upgraded into Bitcoin at block **`982050`** (`3024fa60...`, `15` confirmations against tip `982064`, heights `982050, 982050, 982058`, `header_time_miner_reported: 2026-12-28T19:15:40Z`, `quality: bitcoin`, `time_state: verified` at sync `2026-12-28T21:13:28Z`, commit `d07135ce`, CI run `52386834328` green). Added case study [`submissions/2901acee.md`](submissions/2901acee.md) (`159 -> 160` studies, `205 -> 206` lineage nodes), updated [`submissions/79c81406.md`](submissions/79c81406.md) to former `#1`, cleared all deferred edition-026 polish items (`bc540636.md` `VF-8` `+1w` offset clarified; chain tip heights included beside confirmation counts; historical `C <= 550,800` obligations labeled on `leads/s2754-*.md`; `.work-vm-console.log` `0`-OOM confirmations noted for `424612ff`, `1c6d506b`, and `4414d5d3`), audited `1` new failed CI run (`107/107` total read), verified `709/709` public credits, and refreshed `yukon attribution show` across all `6` new/status-changed submissions plus re-checks (`79c81406`, `6a8e328b`), advancing cumulative unique non-404 attribution records `498 -> 500`. See the [evidence notes](COMMONS.md#edition-027-capture) for capture and attribution details.
## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-027) (pinned wiki tag: `wiki-027`, paired store tag: `edition-027`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (384 rows)](data/frontier.json) · [Submission Lineage (206 nodes)](data/submissions.json) · [Unaccepted Submissions (709 rows)](data/unaccepted.json) · [Submission Credits (709 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `160` [`submissions/`](submissions/2901acee.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
