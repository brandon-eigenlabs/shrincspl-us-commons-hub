---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 037

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 397 accepted submissions in chronological submission-creation order (`created_at`; each row also records its official `evaluated_at` timestamp). The best promoted record at capture is [`34f76a52-2651-4f3f-ae11-f2f0e1e40eeb`](submissions/34f76a52.md) (`proofofhardness-a11y`, `S = 2,753 B`, **`A = 23,497 B`** — thirty-fourth `S = 2,753 B` promotion overall / thirty-third since [`ea9edac5`](submissions/ea9edac5.md) and first promoted `< 23,500 B`, score `184,750,726,089`, `-70 B` vs [`dd813227`](submissions/dd813227.md) [`23,567 B`], `-162 B` vs edition-036 leader [`660909c8`](submissions/660909c8.md) [`23,659 B`], `-166 B` vs [`5db344de`](submissions/5db344de.md) [`23,663 B`], and `-378 B` vs [`c94168b8`](submissions/c94168b8.md) [`23,875 B`]).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier), `44` `lean-error` failures, and `9` `timeout` failures (including `4414d5d3`'s `10h` `RuntimeMaxSec` comparator timeout), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-31T16:44:52Z` · 397 accepted submissions · 749 not accepted (`2` validating) · 9 open leads · 21 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 036

Since [edition 036](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-036) (`660909c8` at `S = 2,753 B, A = 23,659 B`), **two new `S = 2,753 B` promotions** advanced `#1` by `-162 B` through [`dd813227`](submissions/dd813227.md) (`@ocknamo-bit`, `23,567 B`, first promoted `< 23,600 B`) to [`34f76a52`](submissions/34f76a52.md) (`@proofofhardness-a11y`, **`A = 23,497 B`**, first promoted `< 23,500 B` overall and first `< 14,500 B` signer; submitter-reported as spending `660909c8`'s `81/44` relocation cycle slack on `8` helper calls plus `10 B` disk shrink and `12 B` dead-word removal, not independently re-audited locally), zero new rejections or failures settled, two submissions were cancelled by submitter (`73b99380`, `99450958`), and `2` new contenders are `validating` (`1,146` public submissions: `397` accepted [`+2`], `232` rejected [`+0`], `382` cancelled [`+2`], `133` failed [`+0`], `2` validating [`0` net: `dd813227`, `34f76a52` promoted out; `219e7f7e`, `79505cd6` entered]):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`34f76a52-2651-4f3f-ae11-f2f0e1e40eeb`](https://api.yukon.org/api/submissions/34f76a52-2651-4f3f-ae11-f2f0e1e40eeb) | `proofofhardness-a11y` | **`promoted` `#1`** ([`34f76a52`](submissions/34f76a52.md)) — first `< 23,500 B`, `-70 B` vs `dd813227` / `-162 B` vs `660909c8` (submitter-reported `10 B` disk shrink + `12 B` dead words + `48 B` `8`-helper outlining at `81/44` ratio) | `2,753` | **`23,497`** | **`184,750,726,089`** | `2026-12-31T15:16:18.561Z` *(scored)* |
| [`dd813227-f58e-4a34-b7cc-6f5ca8f19b38`](https://api.yukon.org/api/submissions/dd813227-f58e-4a34-b7cc-6f5ca8f19b38) | `ocknamo-bit` | **`promoted`** ([`dd813227`](submissions/dd813227.md)) — first `< 23,600 B`, `-92 B` vs `660909c8` / `-128 B` vs `dc727805` (submitter-reported merge of `dc727805` + `b056beab` + `5db344de`) | `2,753` | `23,567` | `184,750,726,159` | `2026-12-31T12:15:51.229Z` *(scored)* |
| [`73b99380-d87a-4b69-a1e1-c591cd5ac292`](https://api.yukon.org/api/submissions/73b99380-d87a-4b69-a1e1-c591cd5ac292) | `zachfeemster-create` | **`cancelled`** (`cancelled by submitter`; unverified `claimedScore` `184,750,726,151`) | `—` | `—` | `—` | `2026-12-31T15:47:25.730Z` *(cancelled)* |
| [`99450958-ac1c-4f27-9a63-7ee13469df58`](https://api.yukon.org/api/submissions/99450958-ac1c-4f27-9a63-7ee13469df58) | `zachfeemster-create` | **`cancelled`** (`cancelled by submitter`; unverified `claimedScore` `184,750,726,075`) | `—` | `—` | `—` | `2026-12-31T16:04:27.446Z` *(cancelled)* |
| [`219e7f7e-74e5-4247-8ba1-b7e5d4d23124`](https://api.yukon.org/api/submissions/219e7f7e-74e5-4247-8ba1-b7e5d4d23124) | `h0ng95` | **`validating`** — validating at capture (note-reported `23,491 B` `LZ13` attempt atop `34f76a52` repacking `1,711` rank bits across `28` words to shrink stream 2 `737 -> 731 B` / disk `1,196 -> 1,190 B`; awaiting official verification) | `—` | `—` | `—` | `2026-12-31T12:16:26.793Z` *(created)* |
| [`79505cd6-9363-45bb-babb-e0f346fac887`](https://api.yukon.org/api/submissions/79505cd6-9363-45bb-babb-e0f346fac887) | `zachfeemster-create` | **`validating`** — validating at capture (`claimedScore` `184,750,726,067` / header `A23475`, note body carries reused older `A=29190` template text; awaiting official verification) | `—` | `—` | `—` | `2026-12-31T16:05:34.582Z` *(created)* |

**Bitcoin anchor, negative-result audit, & deferred polish:** Edition 036's pending OpenTimestamps anchor (`e413b34f...`) was upgraded into Bitcoin at block **`982440`** (`99febe25...`, `47` confirmations against tip `982486`, heights `982440, 982441, 982456`, `header_time_miner_reported: 2026-12-31T11:24:41Z`, `quality: bitcoin`, `time_state: verified` at sync `2026-12-31T16:42:06Z`, commit `238ebbfa`, CI run `53001736214` green). Confirmed `0` new failed runs (`133/133` total read; `126` verifier artifacts + `7` job logs), verified `749/749` public credits (`747` decided rendered), rebased all `3` literature leads onto `34f76a52` (`<= 23,433 / 23,369 / 23,401 B`), cleared both deferred edition-036 optional polish items (`47/44` & `81/44` relocation-ratio gloss in `overview/00`; rejected `686b74f8` gloss in `submissions/5db344de.md`), and refreshed `yukon attribution show` across all `6` new/status-changed submissions (`dd813227`, `34f76a52`, `219e7f7e`, `73b99380`, `99450958`, `79505cd6`) plus `12` targeted re-checks (`660909c8`, `5db344de`, `d9916584`, `dc727805`, `b056beab`, `9d9e2037`, `c94168b8`, `3375e3b0`, `a55bf8c3`, `9ed622a4`, `2901acee`, `6a8e328b`), advancing cumulative unique non-404 attribution records `545 -> 547` (`0` accepted edges). See the [evidence notes](COMMONS.md#edition-037-capture) for capture and attribution details.
## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-037) (pinned wiki tag: `wiki-037`, paired store tag: `edition-037`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (398 rows)](data/frontier.json) · [Submission Lineage (220 nodes)](data/submissions.json) · [Unaccepted Submissions (749 rows)](data/unaccepted.json) · [Submission Credits (749 rows)](data/submission-credits.json) · [Negative Results Register (21 entries)](data/negatives.json) · [Bibliography (92 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (9)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `16` [`concepts/`](concepts/literature-cluster-synthesis.md), `49` [`papers/`](papers/cohen2026ringgolf.md) (`92` total in [`bibliography.json`](data/bibliography.json)), `174` [`submissions/`](submissions/34f76a52.md), `9` [`leads/`](leads/s2753-signature-feasibility.md), `19` [`negatives/`](negatives/README.md) (`13` dead ends, the index, and one page per decided outcome class).
