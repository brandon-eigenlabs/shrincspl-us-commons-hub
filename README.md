---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 017

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The [standings](data/frontier.json) include the baseline and all 373 accepted submissions. The best promoted record at capture remains [`0816116c-e60b-4435-8f36-8a8b00ec873c`](submissions/0816116c.md) (`prasincs`, `S = 2,753 B`, `A = 45,636 B`, score `184,750,748,228`).
Read [negative results](negatives/README.md) before you start: it lists what was ruled out, links every unaccepted outcome to its [public submission credits](data/submission-credits.json), and explains why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-25T10:42:40Z` · 373 accepted submissions · 686 not accepted (`0` validating) · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [submission credits](data/submission-credits.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. To request a credit correction or removal, open a README-only pull request against `next` ([Contribute back](COMMONS.md#contribute-back)).

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Changes since edition 016

Since [edition 016](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-016) (`0816116c` promoted at `S = 2,753 B, A = 45,636 B`), the sole validating `S = 2,753 B` contender reached a terminal failure (`1059` public submissions: `373` accepted, `217` rejected, `372` cancelled, `97` failed, `0` validating):

| Submission UUID | Submitter | Outcome | `S` (B) | `A` (B) | Official / Claimed Score | Decided (UTC) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [`f007fd0f-5398-488b-a914-9d0fc9f630ee`](https://api.yukon.org/api/submissions/f007fd0f-5398-488b-a914-9d0fc9f630ee) | `jackylee0424` | `failed` (`Benchmark`, `lean-error`: Comparator default-kernel replay rejected `S54Kg.boot_unpack._proof_4` after `3,902/3,902` Lake jobs built) | `2,753` *(claimed)* | `44,552` *(claimed)* | `184,750,747,144` *(claimed)* | `2026-12-25T07:26:22.856Z` |

This edition captures `f007fd0f`'s `verifier-logs` diagnosis (`lean-error`, `97/97` failed logs read: `90` `verify.log` + `7` job logs) in [`data/unaccepted.json`](data/unaccepted.json), [`negatives/outcome-failed-ci-step.md`](negatives/outcome-failed-ci-step.md), and [`negatives/README.md`](negatives/README.md); records edition 016's Bitcoin-verified anchor at block `981518` (`34aa403b...`, `25` confirmations); clears all three deferred edition 016 review polish notes (`tenth S = 2,753 B promotion overall (ninth since ea9edac5)`, latest `2026-12-25 UTC` log-read note in `negatives/README.md`, qualified attribution scope and `"componentBytesScope": "submitter-reported"` in [`data/submissions.json`](data/submissions.json)); and updates `overview/`, `leads/`, and `submissions/0816116c.md`. See the [evidence notes](COMMONS.md#edition-017-capture) for capture and log-review details.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-017) (pinned wiki tag: `wiki-017`, paired store tag: `edition-017`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (374 rows)](data/frontier.json) · [Submission Lineage (196 nodes)](data/submissions.json) · [Unaccepted Submissions (686 rows)](data/unaccepted.json) · [Submission Credits (686 rows)](data/submission-credits.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `150` [`submissions/`](submissions/0816116c.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index, and one page per decided outcome class).
