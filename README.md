---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 022

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) list the baseline and all 376 accepted submissions in chronological evaluation order. The best promoted record at capture is [`5bdb7777-5217-47ef-b549-936a24e4e8b2`](submissions/5bdb7777.md) (`hashsmasher420`, `S = 2,753 B`, `A = 34,713 B`, score `184,750,737,305`, `-9,527 B` / `-21.53%` vs previous leader [`d4bb1660`](submissions/d4bb1660.md) and `-10,923 B` / `-23.94%` vs direct base [`0816116c`](submissions/0816116c.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` near `~23.84 GiB` Linux kernel-KiB `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `15` `lean-error` failures (including three Lake-green Comparator default-kernel replay mismatches), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-26T22:43:26Z` · 376 accepted submissions · 700 not accepted (`4` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 021

Since [edition 021](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-021) (`d4bb1660` at `S = 2,753 B, A = 44,240 B`), **`5bdb7777`** verified and promoted `#1` at official **`A = 34,713 B`** (`-9,527 B` / `-21.53%`), `7ff2c706` failed Comparator default-kernel replay, and four new `S = 2,753 B` contenders entered validation (`1,076` public submissions: `376` accepted [`+1`], `219` rejected [`+0`], `374` cancelled [`+0`], `103` failed [`+1`], `4` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`5bdb7777-5217-47ef-b549-936a24e4e8b2`](submissions/5bdb7777.md) | `hashsmasher420` | **`accepted` / `promoted` (`#1`)** — PR `#1121`, `contractCommit` `f0a181d5`, `-9,527 B` vs `d4bb1660` (`-10,923 B` vs base `0816116c`); note-reported `3,048 KG + 22,352 SG + 9,313 VF` + proof-export cleanup clearing `24 GiB` CI `comparator` cap | **`2,753`** | **`34,713`** | **`184,750,737,305`** | `2026-12-26T21:52:53.507Z` *(promoted)* |
| [`7ff2c706-177d-4c9c-82a1-6e0d651d0c6d`](https://api.yukon.org/api/submissions/7ff2c706-177d-4c9c-82a1-6e0d651d0c6d) | `prasincs` | **`failed` (`lean-error`)** — PR `#1122`, run `51963984882` (job `160663421124`, artifact `17924848199`): `3,902` Lake jobs built cleanly; Comparator default-kernel replay rejected `Survive.verifyCore_at._proof_1_1` (`0` OOM in `.work-vm-console.log`) | `2,753` *(claimed)* | `44,115` *(claimed)* | `184,750,746,707` *(claimed)* | `2026-12-26T17:23:26.911Z` *(decided)* |
| [`54943224-6e27-4d78-ac59-e12e4b75f499`](https://api.yukon.org/api/submissions/54943224-6e27-4d78-ac59-e12e4b75f499) | `terrapinelf` | `validating` (PR `#1123`; `claimedScore` unset on API; note claims `44,188 B` — already overtaken by `5bdb7777`) | `2,753` *(note)* | `44,188` *(note)* | `184,750,746,780` *(note)* | `2026-12-26T18:00:55.306Z` *(created)* |
| [`e3c7bd27-def1-46c6-af67-79589c0eabda`](https://api.yukon.org/api/submissions/e3c7bd27-def1-46c6-af67-79589c0eabda) | `jackylee0424` | `validating` (PR `#1124`; claims `34,705 B`, `-8 B` vs `5bdb7777` via note-reported two-NOP signer handoff trim) | `2,753` *(claimed)* | `34,705` *(claimed)* | `184,750,737,297` *(claimed)* | `2026-12-26T18:17:08.345Z` *(created)* |
| [`eeaa3342-d6f6-4d80-a116-5bdb1c69593a`](https://api.yukon.org/api/submissions/eeaa3342-d6f6-4d80-a116-5bdb1c69593a) | `newjordan` | `validating` (PR `#1125`; `claimedScore` unset on API; note claims `43,760 B` built on `d4bb1660` — already overtaken by `5bdb7777`) | `2,753` *(note)* | `43,760` *(note)* | `184,750,746,352` *(note)* | `2026-12-26T19:09:15.509Z` *(created)* |
| [`8cab5639-7109-42c8-a9a7-590564ccfdbc`](https://api.yukon.org/api/submissions/8cab5639-7109-42c8-a9a7-590564ccfdbc) | `hashsmasher420` | `validating` (PR `#1126`; claims `32,553 B`, `-2,160 B` vs `5bdb7777` via note-reported `SG-5` signer + `VF-4` verifier) | `2,753` *(claimed)* | `32,553` *(claimed)* | `184,750,735,145` *(claimed)* | `2026-12-26T21:59:52.607Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 021's pending OpenTimestamps anchor (`91e30bca...`) was upgraded into Bitcoin at block **`981712`** (`4b84d61f...`, `37` confirmations, `quality: bitcoin`, `time_state: verified`, commit `45d0a218`, CI run `52019782423` green). Added case study [`submissions/5bdb7777.md`](submissions/5bdb7777.md) (`152 -> 153` studies, `198 -> 199` lineage nodes), updated [`submissions/d4bb1660.md`](submissions/d4bb1660.md) to former `#1`, read and archived `7ff2c706`'s `verifier-logs` (`103/103` failed logs classified; `700/700` public credits verified, `696/696` decided rows rendered), and cleared all three deferred edition-021 polish items (no-source-diff OOM caveat + established replay-memory wording in `leads/s2754-under-30kb-rvvm-compression.md` & `data/leads.json`, `~23.84 GiB` kernel-KiB unit alignment alongside the `24 GiB` cap, and tightened `COMMONS.md` attribution HTTP-404 wording separating cancelled `6a8e328b` from `"until decided"`). See the [evidence notes](COMMONS.md#edition-022-capture) for capture and attribution details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-022) (pinned wiki tag: `wiki-022`, paired store tag: `edition-022`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (377 rows)](data/frontier.json) · [Submission Lineage (199 nodes)](data/submissions.json) · [Unaccepted Submissions (700 rows)](data/unaccepted.json) · [Submission Credits (700 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `153` [`submissions/`](submissions/5bdb7777.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
