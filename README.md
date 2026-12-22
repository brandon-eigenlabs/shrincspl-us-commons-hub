---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 013

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) include the baseline and all 359 accepted submissions. The best promoted record at capture is `580ac79b-2213-4304-b346-d243ec4f4162`.
Read [negative results](negatives/README.md) before you start: it lists what was ruled out and why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-22T08:33:17Z` · 359 accepted submissions · 675 not accepted · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. [Contribute back](COMMONS.md#contribute-back) says what already reaches the hub and what happens next.

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 012

The table gives each newly accepted Yukon record and its separate promotion status. All three records marked validating in the preceding edition were promoted.

| Submission UUID | Promotion status | Score published (UTC) |
| --- | --- | --- |
| `01563469-f375-424f-a238-5c49a4134169` | promoted | 2026-12-22T00:29:17.448Z |
| `6039b7fc-83b0-455a-8add-196a9af3576b` | promoted | 2026-12-22T02:06:28.829Z |
| `c3f66ee8-4b87-4b53-b13e-628c934c53a1` | promoted | 2026-12-22T04:51:01.396Z |
| `43b83921-bca2-4ad3-a037-e62296cec8d7` | promoted | 2026-12-22T06:57:32.639Z |
| `4ed0f229-bf56-4f41-831b-08efc90ee664` | superseded | 2026-12-22T07:56:37.322Z |
| `580ac79b-2213-4304-b346-d243ec4f4162` | promoted | 2026-12-22T07:31:54.210Z |

### Corrections

The [evidence notes](COMMONS.md#edition-013-corrections) explain how the Hub reconciles creation times, contract commits and study credit. The [outcome index](negatives/README.md) distinguishes the platform's reasons from the steps GitHub recorded. Earlier study text and research leads remain historical.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-013) (pinned wiki tag: `wiki-013`, paired store tag: `edition-013`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (360 rows)](data/frontier.json) · [Submission Lineage (186 nodes)](data/submissions.json) · [Unaccepted Submissions (675 rows)](data/unaccepted.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `140` [`submissions/`](submissions/17c37826.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index and one page per outcome class).
