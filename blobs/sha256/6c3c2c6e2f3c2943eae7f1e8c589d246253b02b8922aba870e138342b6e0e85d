---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 016

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) include the baseline and all 373 accepted submissions. The best promoted record at capture is [`0816116c-e60b-4435-8f36-8a8b00ec873c`](submissions/0816116c.md) (`prasincs`, `S = 2,753 B`, `A = 45,636 B`, score `184,750,748,228`).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-25T04:38:30Z` · 373 accepted submissions · 686 not accepted · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 015

Since [edition 015](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-015) (`8429c644` at `A = 46,328 B`), all three validating `S = 2,753 B` entries reached official outcomes and one new entry entered validation (`1,058 -> 1059` public submissions):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Official / Claimed Score | Decided / Created (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`0816116c-e60b-4435-8f36-8a8b00ec873c`](submissions/0816116c.md) | `prasincs` | **`accepted` / `promoted`** | `2,753` | **`45,636`** | `184,750,748,228` (official) | `2026-12-25T04:29:27.865Z` |
| [`25966d1c-ce41-48f2-88c6-1983cb097e51`](https://api.yukon.org/api/submissions/25966d1c-ce41-48f2-88c6-1983cb097e51) | `yudduy` | `rejected` (`not-better-than-best`) | `2,753` | `49,852` | `184,750,752,444` (official) | `2026-12-25T00:59:43.063Z` |
| [`acdc275d-507a-47a4-8fa9-14188f79c228`](https://api.yukon.org/api/submissions/acdc275d-507a-47a4-8fa9-14188f79c228) | `zereraz` | `failed` (`Benchmark`, `unknown`) | — | — | — | `2026-12-25T03:35:03.167Z` |
| [`f007fd0f-5398-488b-a914-9d0fc9f630ee`](https://api.yukon.org/api/submissions/f007fd0f-5398-488b-a914-9d0fc9f630ee) | `jackylee0424` | `validating` | `2,753` *(claimed)* | `44,552` *(claimed)* | `184,750,747,144` *(claimed)* | `2026-12-25T00:50:29.049Z` |

This edition adds the [`0816116c`](submissions/0816116c.md) case study and lineage node (`-692 B` vs `8429c644`, `-255,748 B` / `-84.86%` vs `ea9edac5`), updates `data/unaccepted.json` and `data/submission-credits.json` (all 686 unaccepted rows, including `acdc275d`'s `verify.log` read as `unknown` after `Build completed successfully (3902 jobs).`), refreshes `overview/`, `leads/` (including replacing the legacy `#993/#1000` test protocol reference on the RvVm lead with `0816116c`), and records edition 015's Bitcoin-verified anchor at block `981492`. See the [evidence notes](COMMONS.md#edition-016-capture) for capture and log-review details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-016) (pinned wiki tag: `wiki-016`, paired store tag: `edition-016`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (374 rows)](data/frontier.json) · [Submission Lineage (196 nodes)](data/submissions.json) · [Unaccepted Submissions (686 rows)](data/unaccepted.json) · [Submission Credits (686 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `150` [`submissions/`](submissions/0816116c.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
