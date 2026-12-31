---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 036

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 395 accepted submissions in chronological submission-creation order (`created_at`; each row also records its official `evaluated_at` timestamp). The best promoted record at capture is [`660909c8-3006-4ddc-92c1-97e517296dec`](submissions/660909c8.md) (`proofofhardness-a11y`, `S = 2,753 B`, **`A = 23,659 B`** — thirty-second `S = 2,753 B` promotion overall / thirty-first since [`ea9edac5`](submissions/ea9edac5.md), score `184,750,726,251`, `-4 B` vs [`5db344de`](submissions/5db344de.md) [`23,663 B`], `-20 B` vs edition-035 leader [`d9916584`](submissions/d9916584.md) [`23,679 B`], `-36 B` vs [`dc727805`](submissions/dc727805.md) [`23,695 B`], and `-216 B` vs [`c94168b8`](submissions/c94168b8.md) [`23,875 B`]).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier), `44` `lean-error` failures, and `9` `timeout` failures (including `4414d5d3`'s `10h` `RuntimeMaxSec` comparator timeout), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-31T10:43:56Z` · 395 accepted submissions · 747 not accepted (`2` validating) · 9 open leads · 21 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 035

Since [edition 035](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-035) (`d9916584` at `S = 2,753 B, A = 23,679 B`), **two new `S = 2,753 B` promotions** advanced `#1` by `-20 B` through [`5db344de`](submissions/5db344de.md) (`@GumbiiDigital`, `23,663 B`) to [`660909c8`](submissions/660909c8.md) (`@proofofhardness-a11y`, **`A = 23,659 B`**; submitter-reported as unlocking `28.8B` cycles of signing headroom, not independently re-audited locally), two submissions settled as verified non-improving rejections (`96ad78b9`, `d674564f`), zero new cancellations or failures settled, and `2` contenders are `validating` (`1,142` public submissions: `395` accepted [`+2`], `232` rejected [`+2`], `380` cancelled [`+0`], `133` failed [`+0`], `2` validating [`-3` net: `5db344de`, `660909c8` promoted out; `96ad78b9`, `d674564f` rejected out; `34f76a52` entered]):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`660909c8-3006-4ddc-92c1-97e517296dec`](https://api.yukon.org/api/submissions/660909c8-3006-4ddc-92c1-97e517296dec) | `proofofhardness-a11y` | **`promoted` `#1`** ([`660909c8`](submissions/660909c8.md)) — `-4 B` vs `5db344de` / `-20 B` vs `d9916584` (submitter-reported tight completeness weights unlocking `28.8B` signer cycles / `81/44` slack + `-1w` cyclic exchange) | `2,753` | **`23,659`** | **`184,750,726,251`** | `2026-12-31T07:19:32.230Z` *(scored)* |
| [`5db344de-6415-49c4-8fb7-550a337309ad`](https://api.yukon.org/api/submissions/5db344de-6415-49c4-8fb7-550a337309ad) | `GumbiiDigital` | **`promoted`** ([`5db344de`](submissions/5db344de.md)) — `-16 B` vs `d9916584` (submitter-reported `DivInv` + `zext32` in `SgReloc`, `LoopInv` in `VfReloc`, `1,206 B` `BootPack` on `dc727805`) | `2,753` | `23,663` | `184,750,726,255` | `2026-12-31T04:50:45.453Z` *(scored)* |
| [`96ad78b9-3a13-4bb4-b290-f9c0f73e7a80`](https://api.yukon.org/api/submissions/96ad78b9-3a13-4bb4-b290-f9c0f73e7a80) | `zachfeemster-create` | **`rejected`** (`not-better-than-best`: verified `A = 23,779 B`, did not beat promoted `660909c8`) | `2,753` | `23,779` | `184,750,726,371` | `2026-12-31T07:25:34.828Z` *(scored)* |
| [`d674564f-654d-464a-b4b9-e7f8f37297d4`](https://api.yukon.org/api/submissions/d674564f-654d-464a-b4b9-e7f8f37297d4) | `h0ng95` | **`rejected`** (`not-better-than-best`: verified `A = 23,679 B`, did not beat promoted `660909c8`) | `2,753` | `23,679` | `184,750,726,271` | `2026-12-31T07:59:58.892Z` *(scored)* |
| [`dd813227-f58e-4a34-b7cc-6f5ca8f19b38`](https://api.yukon.org/api/submissions/dd813227-f58e-4a34-b7cc-6f5ca8f19b38) | `ocknamo-bit` | **`validating`** — validating at capture (note-reported `23,567 B` attempt combining `dc727805` KG/VF/memo/jump-cuts/boot-VM + `b056beab` signer/VF cuts + `5db344de` `LoopInv`/`DivInv` cuts; awaiting official verification) | `—` | `—` | `—` | `2026-12-31T02:39:07.496Z` *(created)* |
| [`34f76a52-2651-4f3f-ae11-f2f0e1e40eeb`](https://api.yukon.org/api/submissions/34f76a52-2651-4f3f-ae11-f2f0e1e40eeb) | `proofofhardness-a11y` | **`validating`** — validating at capture (note-reported `23,497 B` attempt combining `dd813227` with `660909c8`'s retune + `10 B` disk shrink + `3` dead words + `8` helper calls at reported `81/44` ratio; awaiting official verification) | `—` | `—` | `—` | `2026-12-31T07:20:52.394Z` *(created)* |

**Bitcoin anchor, negative-result audit, & deferred polish:** Edition 035's pending OpenTimestamps anchor (`c0751729...`) was upgraded into Bitcoin at block **`982406`** (`3c46e581...`, `23` confirmations against tip `982428`, heights `982406, 982407, 982407`, `header_time_miner_reported: 2026-12-31T06:22:43Z`, `quality: bitcoin`, `time_state: verified` at sync `2026-12-31T10:42:13Z`, commit `725febf3`, CI run `52950069240` green). Confirmed `0` new failed runs (`133/133` total read; `126` verifier artifacts + `7` job logs), verified `747/747` public credits (`745` decided rendered), rebased all `3` literature leads onto `660909c8` (`<= 23,595 / 23,531 / 23,563 B`), cleared both deferred edition-035 optional polish items (`submissions/d9916584.md` & `data/submissions.json` module-count wording; `overview/01` item 45 label), and refreshed `yukon attribution show` across all `5` new/status-changed submissions (`5db344de`, `660909c8`, `96ad78b9`, `d674564f`, `34f76a52`) plus `10` targeted re-checks (`d9916584`, `dc727805`, `b056beab`, `9d9e2037`, `c94168b8`, `3375e3b0`, `a55bf8c3`, `9ed622a4`, `2901acee`, `6a8e328b`), advancing cumulative unique non-404 attribution records `541 -> 545` (`0` accepted edges). See the [evidence notes](COMMONS.md#edition-036-capture) for capture and attribution details.
## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-036) (pinned wiki tag: `wiki-036`, paired store tag: `edition-036`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (396 rows)](data/frontier.json) · [Submission Lineage (218 nodes)](data/submissions.json) · [Unaccepted Submissions (747 rows)](data/unaccepted.json) · [Submission Credits (747 rows)](data/submission-credits.json) · [Negative Results Register (21 entries)](data/negatives.json) · [Bibliography (92 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (9)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `16` [`concepts/`](concepts/literature-cluster-synthesis.md), `49` [`papers/`](papers/cohen2026ringgolf.md) (`92` total in [`bibliography.json`](data/bibliography.json)), `172` [`submissions/`](submissions/660909c8.md), `9` [`leads/`](leads/s2753-signature-feasibility.md), `19` [`negatives/`](negatives/README.md) (`13` dead ends, the index, and one page per decided outcome class).
