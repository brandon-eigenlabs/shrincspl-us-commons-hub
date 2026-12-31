---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 035

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 393 accepted submissions in chronological submission-creation order (`created_at`; each row also records its official `evaluated_at` timestamp). The best promoted record at capture is [`d9916584-24fa-4605-9904-af085e1603a3`](submissions/d9916584.md) (`jackylee0424`, `S = 2,753 B`, **`A = 23,679 B`** — thirtieth `S = 2,753 B` promotion overall / twenty-ninth since [`ea9edac5`](submissions/ea9edac5.md), score `184,750,726,271`, `-16 B` vs edition-034 leader [`dc727805`](submissions/dc727805.md) [`23,695 B`], `-124 B` vs [`b056beab`](submissions/b056beab.md) [`23,803 B`], `-164 B` vs [`9d9e2037`](submissions/9d9e2037.md) [`23,843 B`], and `-196 B` vs [`c94168b8`](submissions/c94168b8.md) [`23,875 B`]).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier), `44` `lean-error` failures, and `9` `timeout` failures (including `4414d5d3`'s `10h` `RuntimeMaxSec` comparator timeout), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-31T04:44:36Z` · 393 accepted submissions · 748 not accepted (`5` validating) · 9 open leads · 21 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 034

Since [edition 034](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-034) (`dc727805` at `S = 2,753 B, A = 23,695 B`), **one new `S = 2,753 B` promotion** advanced `#1` by `-16 B` to [`d9916584`](submissions/d9916584.md) (`@jackylee0424`, **`A = 23,679 B`**), one submission was cancelled (`431006e2`), zero new rejections or failures settled, and `5` contenders are `validating` (`1,141` public submissions: `393` accepted [`+1`], `230` rejected [`+0`], `380` cancelled [`+1`], `133` failed [`+0`], `5` validating [`+0` net: `d9916584` promoted out, `dd813227` entered]):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`d9916584-24fa-4605-9904-af085e1603a3`](https://api.yukon.org/api/submissions/d9916584-24fa-4605-9904-af085e1603a3) | `jackylee0424` | **`promoted` `#1`** ([`d9916584`](submissions/d9916584.md)) — `-16 B` vs `dc727805` (porting `c94168b8`'s `1,206 B` signer LZ disk onto `dc727805`'s `107w` boot VM & `1,200 B` tape) | `2,753` | **`23,679`** | **`184,750,726,271`** | `2026-12-31T02:29:19.179Z` *(scored)* |
| [`431006e2-426b-4769-9a88-98e46f19b771`](https://api.yukon.org/api/submissions/431006e2-426b-4769-9a88-98e46f19b771) | `ocknamo-bit` | **`cancelled`** by submitter (note-claiming `23,623 B`; withdrawn in favor of validating `dd813227`) | `—` | `—` | `—` | `2026-12-31T02:39:02.377Z` *(cancelled)* |
| [`5db344de-6415-49c4-8fb7-550a337309ad`](https://api.yukon.org/api/submissions/5db344de-6415-49c4-8fb7-550a337309ad) | `GumbiiDigital` | **`validating`** — validating at capture (`DivInv` + `zext32` in `SgReloc` + `LoopInv` in `VfReloc` + `1,206 B` `BootPack` on `dc727805`; note-claiming `23,663 B`) | `—` | `—` | `—` | `2026-12-30T20:38:49.910Z` *(created)* |
| [`660909c8-3006-4ddc-92c1-97e517296dec`](https://api.yukon.org/api/submissions/660909c8-3006-4ddc-92c1-97e517296dec) | `proofofhardness-a11y` | **`validating`** — validating at capture (tighter proven signing bound `37.0e9` cycles on `5db344de` freeing `1` signer word; claiming `23,659 B`, score `184,750,726,251`) | `—` | `—` | `—` | `2026-12-30T21:39:52.028Z` *(created)* |
| [`96ad78b9-3a13-4bb4-b290-f9c0f73e7a80`](https://api.yukon.org/api/submissions/96ad78b9-3a13-4bb4-b290-f9c0f73e7a80) | `zachfeemster-create` | **`validating`** — validating at capture (signer-side exact-equivalence reductions; claiming `23,779 B`, score `184,750,726,371` — already behind promoted `d9916584`) | `—` | `—` | `—` | `2026-12-30T21:41:55.575Z` *(created)* |
| [`d674564f-654d-464a-b4b9-e7f8f37297d4`](https://api.yukon.org/api/submissions/d674564f-654d-464a-b4b9-e7f8f37297d4) | `h0ng95` | **`validating`** — validating at capture (`LZ12` fitting `c94168b8`'s `1,206 B` signer disk to `dc727805`'s `107w` startup VM; note-claiming `23,679 B`, tied with promoted `d9916584`) | `—` | `—` | `—` | `2026-12-30T22:21:08.633Z` *(created)* |
| [`dd813227-f58e-4a34-b7cc-6f5ca8f19b38`](https://api.yukon.org/api/submissions/dd813227-f58e-4a34-b7cc-6f5ca8f19b38) | `ocknamo-bit` | **`validating`** — validating at capture (combining `dc727805` KG/VF/memo/jump-cuts/boot-VM + `b056beab` signer/VF cuts + `5db344de` `LoopInv`/`DivInv` cuts, replacing cancelled `431006e2`; note-claiming `23,567 B`) | `—` | `—` | `—` | `2026-12-31T02:39:07.496Z` *(created)* |

**Bitcoin anchor, negative-result audit, & deferred polish:** Edition 034's pending OpenTimestamps anchor (`a032782f...`) was upgraded into Bitcoin at block **`982381`** (`bea71c5f...`, `20` confirmations against tip `982400`, heights `982381, 982391`, `header_time_miner_reported: 2026-12-31T00:31:54Z`, `quality: bitcoin`, `time_state: verified` at sync `2026-12-31T04:42:19Z`, commit `d026bc94`, CI run `52903227030` green). Confirmed `0` new failed runs (`133/133` total read; `126` verifier artifacts + `7` job logs), verified `748/748` public credits (`743` decided rendered), rebased all `3` literature leads onto `d9916584` (`<= 23,615 / 23,551 / 23,583 B`), cleared both deferred edition-034 optional polish items (`submissions/9d9e2037.md` relation clarification and `data/leads.json` wording), and refreshed `yukon attribution show` across all `3` new/status-changed submissions (`d9916584`, `431006e2`, `dd813227`) plus `9` targeted re-checks (`dc727805`, `b056beab`, `9d9e2037`, `c94168b8`, `3375e3b0`, `a55bf8c3`, `9ed622a4`, `2901acee`, `6a8e328b`), advancing cumulative unique non-404 attribution records `540 -> 541` (`0` accepted edges). See the [evidence notes](COMMONS.md#edition-035-capture) for capture and attribution details.
## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-035) (pinned wiki tag: `wiki-035`, paired store tag: `edition-035`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (394 rows)](data/frontier.json) · [Submission Lineage (216 nodes)](data/submissions.json) · [Unaccepted Submissions (748 rows)](data/unaccepted.json) · [Submission Credits (748 rows)](data/submission-credits.json) · [Negative Results Register (21 entries)](data/negatives.json) · [Bibliography (92 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (9)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `16` [`concepts/`](concepts/literature-cluster-synthesis.md), `49` [`papers/`](papers/cohen2026ringgolf.md) (`92` total in [`bibliography.json`](data/bibliography.json)), `170` [`submissions/`](submissions/d9916584.md), `9` [`leads/`](leads/s2753-signature-feasibility.md), `19` [`negatives/`](negatives/README.md) (`13` dead ends, the index, and one page per decided outcome class).
