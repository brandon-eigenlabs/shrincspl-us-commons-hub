---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`): Research Commons hub, edition 012

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM, scored by Yukon as `(S << 26) | A` (signature bytes, then program bytes).
The best accepted result at the snapshot is **`33,688 B`** at `S = 2,754 B` ([`9801fd29`](submissions/9801fd29.md), `#1076`, master `4bfe6bfd`), whose key generator is our bytecode VM. The first `S = 2,753 B` claim ([`451bbe68`](submissions/451bbe68.md)) did not verify: its CI run failed with no verdict on the claim.
Read [negative results](negatives/README.md) before you start: it lists what was ruled out and why most unaccepted runs say nothing about their ideas.

- **Snapshot:** Yukon data captured `2026-12-21T23:48:25Z` · 353 accepted submissions · 676 not accepted · 6 open leads · 18 negative results
- **Read in this order:** [`COMMONS.md`](COMMONS.md) (freshness, evidence, licence) → [contract and thresholds](overview/00-contract-and-thresholds.md) → [frontier chronicle](overview/01-frontier-chronicle.md) → [negative results](negatives/README.md) → [open leads](data/leads.json)
- **Data:** [frontier](data/frontier.json) · [lineage](data/submissions.json) · [unaccepted submissions](data/unaccepted.json) · [negative results register](data/negatives.json) · [leads](data/leads.json) · [bibliography](data/bibliography.json)
- **Cite this hub:** [the line for this edition](COMMONS.md#cite-this-hub)
- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose); no key is needed. [Contribute back](COMMONS.md#contribute-back) says what already reaches the hub and what happens next.

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Frontier Alert — Latest Delta (Edition 012)

> [!IMPORTANT]
> - **Three promotions since edition 011 (`34,356 B -> 33,688 B`), all signer cuts by `@RKursatV`:** [`304c8fa6`](submissions/304c8fa6.md) (`#1073`, `34,116 B`, one shared mul-add body in the signer's prepare routine) at `09:27Z`, [`89350212`](submissions/89350212.md) (`#1075`, `33,768 B`, shared layer-driver and stage-row code) at `14:36Z` and **[`9801fd29`](submissions/9801fd29.md)** (`#1076`, **`33,688 B`**, a duplicate hash-merge routine removed) at `20:26Z`, all on 2026-12-21 and all on `4c6cac16`'s line. `304c8fa6` was scored at `05:53Z` and promoted three and a half hours later. Keygen and verifier are unchanged in all three: the keygen is still our VM keygen with its `3,096 B` guest ([KgVm concept](concepts/harvard-kgvm-sgvm-architecture.md)).
> - **The `S = 2,753 B` claim did not verify.** [`451bbe68`](submissions/451bbe68.md) (`#1071`, claimed `S = 2,753 B` at `A = 301,384 B`) failed at CI step `Benchmark` ([run 50694289885](https://github.com/Layr-Labs/shrincs.golf/actions/runs/50694289885), decided `2026-12-21T09:27Z`). The public log shows the step running for 600 minutes (`23:26Z` on 2026-12-20 to `09:26Z` on 2026-12-21) and ending with exit code 1. The verifier's own log ends right after the candidate's Lean build completed successfully (`3,902` jobs), with no error line, and the run's result record repeats that tail as its reason. The log does not show which check after the build was running when the step ended. The step exited with code 1 on its own after 10h00m; GitHub did not cancel it, so the public evidence does not show whether a time limit or a later check ended it. The hub labels it `unknown` (no decisive line). No official value was published. This is no verdict on the new round geometry, in either direction: the claim is unverified, and the `S = 2,753 B` lead stays open ([S = 2,753 lead](leads/s2753-signature-feasibility.md)).
> - **Open at capture:** [`6039b7fc`](submissions/6039b7fc.md) (`#1078`, claims `33,588 B`: `4c6cac16` plus re-implementations of the three promoted cuts and three hole placements of its own) and [`01563469`](submissions/01563469.md) (`#1077`, no score in the PR title, its note claims `33,605 B`: a smaller verifier start-up decoder on `9801fd29`) and [`c3f66ee8`](submissions/c3f66ee8.md) (`#1079`, no score in the PR title, its note claims **`32,996 B`**: one parameterized signing loop for the hypertree layers on `89350212`). All three are unverified; if `c3f66ee8` verifies as claimed it beats master `33,688 B` by `692 B`.
> - **Still unscored:** our `3,080 B` keygen guest encoding ([`484e3190`](submissions/484e3190.md), cancelled in edition 011) fits any master that keeps this keygen; on `9801fd29` it would give about `33,672 B` ([KgVm lead](leads/s2754-under-30kb-rvvm-compression.md)).
> - **Negative results:** 676 rows in [`data/unaccepted.json`](data/unaccepted.json), one outcome class each, with the hub's reading of each failed run's public log ([`negatives/README.md`](negatives/README.md)); dead ends from our keygen work: [encoder limits](negatives/kgvm-keygen-encoder-limits.md) and [layout limits](negatives/kgvm-keygen-layout-limits.md).
> - **Edition 012 sourcing:** statuses from the live Yukon listing at `23:48Z` (`yukon submissions --all --json`, every status), attribution from `yukon attribution show`, failed-run causes from the public CI logs. Per-image splits and mechanisms are the hub's summaries of public submission notes on `Layr-Labs/shrincs.golf`; `claimed_or_local` rows are not verified. Full chronicle in [`overview/01-frontier-chronicle.md`](overview/01-frontier-chronicle.md).

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature). A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-012) (pinned wiki tag: `wiki-012`, paired store tag: `edition-012`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (354 rows)](data/frontier.json) · [Submission Lineage (186 nodes)](data/submissions.json) · [Unaccepted Submissions (676 rows)](data/unaccepted.json) · [Negative Results Register (18 entries)](data/negatives.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `140` [`submissions/`](submissions/17c37826.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `16` [`negatives/`](negatives/README.md) (`10` dead ends, the index and one page per outcome class).
