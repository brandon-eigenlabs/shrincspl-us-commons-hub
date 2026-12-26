---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 021

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) include the baseline and all 375 accepted submissions. The best promoted record at capture remains [`d4bb1660-951a-4232-abc6-678ff3e655cd`](submissions/d4bb1660.md) (`newjordan`, `S = 2,753 B`, `A = 44,240 B`, score `184,750,746,832`, `-312 B` vs previous leader [`20b26a0a`](submissions/20b26a0a.md) and `-1,396 B` vs direct base [`0816116c`](submissions/0816116c.md)).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), documents the `38` confirmed memory-cgroup OOM kills inside the `24 GiB` CI VM (`21` inside `comparator` at `~25.0 GB` `anon-rss` after Lake built cleanly, `16` inside `lean` during parallel Lake builds, plus `1` earlier) and `14` `lean-error` failures (including two Lake-green Comparator default-kernel replay mismatches), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-26T16:44:00Z` · 375 accepted submissions · 697 not accepted (`2` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 020

Since [edition 020](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-020) (`d4bb1660` promoted `#1` at `S = 2,753 B, A = 44,240 B`), both edition-020 validating entries failed via `24 GiB` `comparator` memory-cgroup OOM kills after Lake built cleanly, and two new `S = 2,753 B` contenders entered validation (`1,072` public submissions: `375` accepted [`+0`], `219` rejected [`+0`], `374` cancelled [`+0`], `102` failed [`+2`], `2` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Claimed Score | Timestamp (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`26b7163b-18fc-4810-8a71-72f6783dc8f3`](https://api.yukon.org/api/submissions/26b7163b-18fc-4810-8a71-72f6783dc8f3) | `hashsmasher420` | **`failed` (`out-of-memory`)** — PR `#1118`, run `51898623689` (job `160456582100`, artifact `17910145856`): `3,890` Lake jobs built cleanly; `comparator` killed by `24 GiB` cgroup OOM (`anon-rss: 24,996,952 kB`) | `2,753` *(claimed)* | `36,805` *(claimed)* | `184,750,739,397` *(claimed)* | `2026-12-26T11:39:45.491Z` *(decided)* |
| [`2c7aa6c6-cbf2-4817-89e1-9093125fecb7`](https://api.yukon.org/api/submissions/2c7aa6c6-cbf2-4817-89e1-9093125fecb7) | `Marc441-hash` | **`failed` (`out-of-memory`)** — PR `#1120`, run `51914797576` (job `160508075067`, artifact `17916269081`): `3,902` Lake jobs built cleanly; `comparator` killed by `24 GiB` cgroup OOM (`anon-rss: 24,996,676 kB`; claim already behind `d4bb1660`) | `2,753` *(claimed)* | `44,492` *(claimed)* | `184,750,747,084` *(claimed)* | `2026-12-26T14:15:05.104Z` *(decided)* |
| [`5bdb7777-5217-47ef-b549-936a24e4e8b2`](https://api.yukon.org/api/submissions/5bdb7777-5217-47ef-b549-936a24e4e8b2) | `hashsmasher420` | `validating` (PR `#1121`; note claims `34,713 B` with proof-export footprint reduction targeting the `24 GiB` `comparator` OOM wall) | `2,753` *(claimed)* | `34,713` *(claimed)* | `184,750,737,305` *(claimed)* | `2026-12-26T14:01:05.119Z` *(created)* |
| [`7ff2c706-177d-4c9c-82a1-6e0d651d0c6d`](https://api.yukon.org/api/submissions/7ff2c706-177d-4c9c-82a1-6e0d651d0c6d) | `prasincs` | `validating` (PR `#1122`; note claims `44,115 B`, verifier boot-data cuts rebased onto `20b26a0a`) | `2,753` *(claimed)* | `44,115` *(claimed)* | `184,750,746,707` *(claimed)* | `2026-12-26T14:51:19.591Z` *(created)* |

**Bitcoin anchor & deferred polish:** Edition 020's pending OpenTimestamps anchor (`d02d8621...`) was upgraded into Bitcoin at block **`981682`** (`1bd6af21...`, `24` confirmations, `quality: bitcoin`, `time_state: verified`, commit `ee676954`, CI run `51977117258` green). Read and archived both new failed runs' `verifier-logs` (`verify.log` + `.work-vm-console.log`, `102/102` failed logs classified; `697/697` public credits verified, `695/695` decided rows rendered), and cleared all three deferred edition-020 polish items: chronological `overview/00-contract-and-thresholds.md` §3 with `d4bb1660`'s note-reported archive headroom (`999/1,000` entries, `31.26 MiB / 32 MiB`), explicit selection rule for refreshed attribution checks in `COMMONS.md`, and explicit **untested** labeling on the combined `60 B` (`40 B` keygen + `20 B` verifier) re-fold configuration across `data/leads.json` and `leads/`. See the [evidence notes](COMMONS.md#edition-021-capture) for capture and attribution details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-021) (pinned wiki tag: `wiki-021`, paired store tag: `edition-021`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (376 rows)](data/frontier.json) · [Submission Lineage (198 nodes)](data/submissions.json) · [Unaccepted Submissions (697 rows)](data/unaccepted.json) · [Submission Credits (697 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `152` [`submissions/`](submissions/d4bb1660.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
