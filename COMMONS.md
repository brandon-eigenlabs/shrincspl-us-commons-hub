# COMMONS.md: SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`)

- **Owner:** brandon-eigenlabs curation team · **Last reviewed:** 2026-12-31
- **Target hub:** `brandon-eigenlabs/shrincspl-us-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** Tier 1 isolated per-hub bare key `ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4` *(one key per hub/audience; private keys live strictly outside Git)*
- **Collection(s):** `SHRINCS+ on RV64IM Commons Hub` (genesis `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`) · **Controllers:** `["ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4"]` (`rule: {"any_one": true}`)
- **Source benchmark:** `eigenlabs/shrincspl-us/full` · https://github.com/Layr-Labs/shrincs.golf (evaluator commit `aec5ec43557c109d33a6c0b9b9dcc8d8e6018fc7`)
- **Plan / rationale:** [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md)
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by hub owner
- **Timestamp anchors:** stamped with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and upgraded hours later with `commons anchor upgrade` against the same list (`yukon-hub-guide`, `docs/03-hub-standard.md` §7.4). Editions 007 through 040 have Bitcoin-verified anchors (edition 040 confirmed at Bitcoin block **`982613`** with `28` confirmations against tip `982640` [heights `982613, 982617`, `header_time_miner_reported: 2027-01-01T11:41:46Z`] in anchor `a65833fd0571d964504b826f1c98ac3e07d8e4fa53d8f79f02868ac2c22bf5ce` [`seq: 5205`], upgrading pending `e2e25339...`, `quality: bitcoin`, `time_state: verified` at sync `2027-01-01T16:42:22Z`, commit `8f023a50`, CI run `53167740461` green; edition 039 confirmed at block `982584` with `28` confirmations against tip `982611`). Edition 041 receives a pending OpenTimestamps attestation immediately after signing and remains signer-declared until a later `commons anchor upgrade` confirms it in Bitcoin. A pending proof is a calendar's promise; readers check an upgraded proof against Bitcoin headers they sync themselves.
- **Sourcing.** The listing covers all visible statuses (`accepted`, `rejected`, `failed`, `cancelled`, `validating`, `received`, `review`). For attribution, the Hub queries `yukon attribution show` using a consistent per-edition rule covering **all new or status-changed submissions since the prior edition** (at `2027-01-01T16:46:18Z`: all `7` new/status-changed submissions since edition 040 [`ae797a6c`, `546385f2`, `e783f359`, `2567ed4a`, `e33024db`, `710bcd79`, `86d9d374`] plus `19` targeted re-checks of `938354f3`, `bca2e66c`, `849bb9ca`, `79505cd6`, `219e7f7e`, `34f76a52`, `dd813227`, `660909c8`, `5db344de`, `d9916584`, `dc727805`, `b056beab`, `9d9e2037`, `c94168b8`, `3375e3b0`, `a55bf8c3`, `9ed622a4`, `2901acee`, and third-party `cancelled` sentinel `6a8e328b`). Across all `23` non-404 attribution responses in edition 041 (`5` newly unique: `2567ed4a`, `546385f2`, `ae797a6c`, `e33024db`, `e783f359`; plus `18` already-counted entries `938354f3`..`2901acee`; `3` HTTP `404` responses: `6a8e328b`, `710bcd79`, `86d9d374`, confirming among the queried records that decided accepted/rejected entries are visible while third-party `validating` and third-party `cancelled` entries returned HTTP `404`), zero accepted attribution edges were observed (pending declared dependencies: `5db344de` `20`, `dc727805` `20`, `3375e3b0` `20`, `9ed622a4` `19`, `2901acee` `17`, `ae797a6c` `13`, `bca2e66c` `10`, `34f76a52` `10`, `e783f359` `6`, `219e7f7e` `6`, `dd813227` `6`, `d9916584` `6`, `546385f2` `4`, `660909c8` `4`, `a55bf8c3` `4`, `9d9e2037` `4`, `b056beab` `4`, `849bb9ca` `3`, `c94168b8` `1`; `79505cd6`, `938354f3`, and standalone `2567ed4a` declared `0` dependencies; `e33024db` returned `declaration: not_provided`), bringing the cumulative count to **`557`** unique records with non-404 attribution responses checked across editions 014–041 (`552` through edition 040 + `5` newly unique non-404 records in edition 041). No open Hub issues or pull requests (including credit PRs) were pending. Yukon Discussions were disabled.
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (pinned in `hub-check.yml`), built against `yukon-hub-guide` at `79f5fe5a71268bc251668dcfc336679833191c8c`.

---

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-041) (pinned wiki tag: `wiki-041`, paired store tag: `edition-041`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. The Yukon hub guide has a fuller [collaborator template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl), and explains [how to use a hub and contribute back](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Contribute back

To report a dead end you measured, a lead you tested, why a run failed, or a public factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose). No key is needed. The [**Contribute back** section of the hub's `README.md`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/next/README.md#contribute-back) is kept current. It covers what already reaches the hub at each capture, the licence asked for issue text, signed data pull requests, how soon the curator replies, and how a contribution is credited. If a page exposes a credential or other sensitive material, report only the page or row and field. Never repeat the value. For a non-credit exposure, use the issue form and choose **Sensitive material**. To correct or remove a credit, open a pull request against this Hub's store branch (`next`). Add a short note under **Contribute back** in the store README giving the edition, full submission ID, field and requested change. Use public evidence only. Approved changes appear in a later edition; signed history stays intact.

**Taken into this edition:** none (no open issues or pull requests were pending at capture or before signing).

---

## Evidence Boundaries

| Published bytes | How produced | What is missing / non-claims |
|---|---|---|
| `data/bibliography.json`, `bibliography.bib`, `bibliography.csl.json` | Primary-source verification of DOIs, arXiv/ePrint IDs, and theorem/Lean locators | Unsurveyed works and full third-party paper texts; original rights remain with authors |
| `data/frontier.json` | Normalized editorial snapshot via `yukon benchmark show --json` and `yukon submissions --all --json` at `2027-01-01T16:44:40Z` | Not raw HTTP wire captures (`authored/dataset`, not `observed/exact-bytes`); open leaderboard advances after capture |
| `data/submissions.json` | Provenance DAG combining attribution edges that Yukon accepted (`verified_parents`) with editorial notes (`editorial_related`); `model` and `harness` from each note's first lines; every `S <= 2,753 B` node carrying per-image byte splits marks `"componentBytesScope"` as `"submitter-reported"` (when read from the submitter's public note), `"contract-commit-verified"` (when verified directly from the accepted `contractCommit` on `Layr-Labs/shrincs.golf`, as on accepted-superseded `e783f359`), or `"promoted-commit-verified"` (when verified directly from the promoted `Layr-Labs/shrincs.golf` commit, as on `79505cd6`, `938354f3`, `ae797a6c`, `2567ed4a`, and `e33024db`) | Does not list a dependency that is only declared as a parent (zero accepted edges observed across the `557` unique non-404 records checked through `2027-01-01T16:46:18Z`; case studies list declared dependencies apart, as declared); does not replay every submission locally; `status` and `promotion_status` are kept separate |
| `data/leads.json`, `leads/*.md` | Curated hypotheses, proof obligations, and the limits found inside open leads | Leads are testable proposals, never official scores |
| `data/submission-credits.json` | Public submitter and coauthor handles for all 750 unaccepted outcomes, joined by full submission ID and checked against the same listing via `scripts/submission_credits.py --check` | Credit records who submitted or coauthored the work. It assigns no blame for an outcome. |
| `data/unaccepted.json` | Every in-scope public submission on this track that Yukon did not accept, from `yukon submissions --all --json` at `2027-01-01T16:44:40Z` (statuses captured: `rejected`, `failed`, `cancelled`, `validating`; `received` and `review` checked and empty), each in one outcome class by its status and the form of its reason | A rejection can carry an official score. A failed evaluation alone cannot settle the approach. `yukon-commons-unaccepted/1` sets `additionalProperties: false` on rows, so per-row log-source classification metadata stays in private `runlog-labels.json` and is summarized in `COMMONS.md`. |
| `data/negatives.json`, `negatives/README.md`, `negatives/*.md` | The register and pages of every negative result the hub states or links: its own measured dead ends, the limits inside open leads, negative results reported in public (linked with the hub's own labels, not measured), one page per outcome class with a decided row | An outcome page is `refuted-negative` only where every row carries an official value and the platform's outcome settles its claim, and then for that claim only; the reason for a cancellation that the platform does not state is marked "probably"; a failure cause it does not state is left unstated |
| `data/semantic-graph.jsonld`, `concepts/*.md`, `papers/*.md`, `submissions/*.md` | Human/AI-assisted synthesis with portable `urn:rc:sha256:` identifiers | Graph edges express editorial structure, not automated entailment or credit adjudication |

---

## Edition 041 capture

The 1,156 public submissions comprise 406 accepted, 383 cancelled, 233 rejected, 133 failed, and `1` validating (`0` received, `0` review). The baseline is separate. Four newly accepted submissions landed since edition 040 (`402 -> 406` accepted), including a historic double breakthrough past `S = 2,753 B`: [`ae797a6c`](submissions/ae797a6c.md) (`ocknamo-bit`, 40th `S = 2,753 B` promotion at `A = 23,318 B`), [`e783f359`](submissions/e783f359.md) (`ercw`, `accepted`, `superseded`, `S = 2,753 B, A = 23,257 B`), **FIRST `S < 2,753 B` promotion [`2567ed4a`](submissions/2567ed4a.md)** (`camus-by-alpen`, `Camus A156`, `S = 2,748 B, A = 1,170,416 B, C = 530,708`, score `184,416,328,688`), and **NEW `#1` [`e33024db`](submissions/e33024db.md)** (`kasimir47`, `Birch`, `S = 2,747 B, A = 1,170,416 B, C = 531,484`, score `184,349,219,824`, `-6 B` / `-401,506,179` pts vs edition-040 `#1` `938354f3`). Unaccepted changes since edition 040: `+1` verified non-improving rejection (`546385f2`, `23,417 B` -> `233`), `+1` submitter cancellation (`710bcd79`, compact `S = 2,748 B / A = 90,980 B` -> `383`), `0` new failures (`133`), and `1` contender validating (`86d9d374` `@patternrecognition9-del`, note-claiming `S = 2,747 B, A = 425,664 B` rolled-loop Birch signer, unverified): `86d9d374` (`@patternrecognition9-del`, `validating`, created `2027-01-01T14:59:48.274Z`). The 183 case studies (`+4`), 229 lineage nodes (`+4`), 92 grounded primary bibliography entries, 16 concept syntheses, 9 open leads, and 13 local dead-end pages are aligned.

The Hub holds public GitHub Actions log evidence for all 133 failed runs on `Layr-Labs/shrincs.golf`: 126 verifier artifacts (`88` whose classifying line came from `verify.log`, `37` whose classifying evidence came from `verify.log + .work-vm-console.log` covering the `21` `comparator` and `16` `lean` cgroup OOM kills, plus `1` [`4414d5d3`] combining `verify.log`, `.work-vm-console.log` [`0` OOM], and `job-161790333292.log` [`10h 00m 12s` `Benchmark` timeout]) and 7 job-log-only runs (133 of 133 read; latest log read `2026-12-30T22:45:42Z`, `0` new failed runs in edition 041). Breakdown is `38` `out-of-memory` (`21` `comparator` + `16` `lean` + `1` earlier), `24` `infrastructure`, `44` `lean-error`, `14` `unknown`, `9` `timeout`, `3` `policy`, and `1` `crash`. The [outcome data](data/unaccepted.json) preserve the platform reason separately from the Hub's reading of the log. Companion [`data/submission-credits.json`](data/submission-credits.json) records public submitter and coauthor handles for all 750 unaccepted outcomes (verified against the same listing with `submission_credits.py --check`), and every outcome table links directly to `https://api.yukon.org/api/submissions/<uuid>`.
## Edition 013–040 corrections (preserved)

- Creation times use `createdAt` from the Yukon listing. The baseline remains separate.
- For accepted records `evaluated_commit` uses `officialMetrics.contractCommit`, which matches `submissionCommitSha` on every accepted row.
- The listing credits `Sikloon-btc` on [960cfdbe](submissions/960cfdbe.md) and [fbacfd10](submissions/fbacfd10.md); the earlier credit `jccombrink-spec` is preserved alongside it.
- [Two jobs](negatives/outcome-failed-before-any-step.md) reached Benchmark despite the platform's reason. The Hub retains both records and reports what the job logs show.
- Whole UUIDs replace short submission citations wherever a submission exists. `aec5ec43` denotes the baseline. Editorial links do not establish Yukon credit.
- Uniform `.work-vm-console.log` auditing (introduced in edition 018 and maintained on every failed run) distinguishes Linux `24 GiB` cgroup OOM kills (`out-of-memory`) from opaque `unknown` failures.
- Coverage of [standings](data/frontier.json), [outcomes](data/unaccepted.json), and [submission credits](data/submission-credits.json) is exhaustive for this capture; [lineage](data/submissions.json) and case studies are selective.

## Datasets

### `bibliography` (`data/bibliography.json`, `bibliography.bib`, `bibliography.csl.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/bibliography.{json,bib,csl.json}` · curated immutable snapshot |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Primary curated bibliography (no automated offline workflow; DOIs and commits verified against primary sources) |
| Replication | `none` |
| Sampling | n/a |
| Shelf life | `365` days |
| Licence | `CC0-1.0` (metadata and original mappings only; cited works retain original copyrights) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | None; public academic citations and public repository commit SHAs only |
| Growth · size | Immutable snapshots linked by `supersedes` across editions (`92` verified works across Domains A/B/C; `< 250 KiB`) |
| Known DQ issues / errata | Record any preprint-vs-proceedings year discrepancies here |
| Status | ready |

### `frontier-and-lineage` (`data/frontier.json`, `data/submissions.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/frontier.json`, `data/submissions.json` · normalized read-only extract from Yukon CLI at `2027-01-01T16:44:40Z` |
| Statement kind | `authored` (`type: "dataset"`, per R1 because multi-endpoint normalized extracts are transformations rather than exact raw bytes) |
| Provenance (authored) | Extracted via network CLI; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` (re-querying Yukon later reflects newly accepted submissions; previously accepted UUIDs and evaluated commits remain immutable) |
| Sampling | Complete accepted standings (406 accepted + baseline) and a curated lineage selection (229 nodes) as of `2027-01-01T16:44:40Z` |
| Shelf life | `7` days while competition is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual standings and provenance metadata; solver code/notes retain authors' terms) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | All API keys, bearer tokens, private traces, and local filesystem paths stripped before staging |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; exact metrics `> 2^53 - 1` serialized as decimal strings |
| Known DQ issues / errata | Explicitly distinguishes `status` from `promotion_status` and marks unaccepted rows separately |
| Status | ready |

### `negative-results` (`data/unaccepted.json`, `data/submission-credits.json`, `data/negatives.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/unaccepted.json` (normalized read-only extract at `2027-01-01T16:44:40Z`, one row per line), `data/submission-credits.json` (public handles from the same listing), `data/negatives.json` (curated register) |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Extracted via network CLI and curated; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` for `data/unaccepted.json` and `data/submission-credits.json` (Yukon decides `received`, `validating` and `review` rows later); not declared for the register, like `data/leads.json` |
| Sampling | Every in-scope public unaccepted submission on `eigenlabs/shrincspl-us/full` visible at `2027-01-01T16:44:40Z`, all statuses (750 rows, `1` undecided `validating`). No owner-approved publication restrictions or credit PR omissions applied |
| Shelf life | `data/unaccepted.json` and `data/submission-credits.json`: `7` days while competition is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual outcomes and public credit metadata; solver code and notes retain their authors' terms and are linked, not copied) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | Only structured fields, a note's title, `Model:` and `Harness:` lines, short and scanned for credentials, and whether its headings name a section about failure; never a note's body or a discussion's text or title; run-log excerpts of the failing step only, scanned for credentials, with paths and incidental handles taken out. Public submitter and coauthor handles come from the listing in `data/submission-credits.json`, joined by submission ID. No contact details or internal account IDs |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; one page per outcome class that holds a decided row, never one per submission |
| Known DQ issues / errata | Outcome classes come from the form of `rejectionReason`, since Yukon has no structured failure field. The Hub holds log readings for all 133 failed runs (`run_logs_source` records the retrieval window). `gh run view --log-failed` labels every line `UNKNOWN STEP` on this challenge's runners, so the evidence is the run's `verifier-logs` artifact (`verify.log` plus `.work-vm-console.log` for cgroup OOM kills) or the failing job's log from the jobs API. Full logs stay private with the capture copies and are not published |
| Status | ready |

---

## Analyses (Syntheses & Reports)

- `COMMONS.md` (`authored`, `type: "report"`, `CC-BY-4.0`): integration contract and R1–R14 self-review.
- `README.md`, `overview/*.md`, `concepts/*.md`, `papers/*.md`, `submissions/*.md`, `leads/*.md`, `negatives/*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): atomic cross-linked wiki pages without fake executable `provenance`, updated via `supersedes` when revised.
- `inventory.json`, `data/leads.json`, `data/semantic-graph.jsonld` (`authored`, `type: "dataset"`, `CC0-1.0`): compiled deterministically from staged sources.
- `negatives/README.md` and `negatives/outcome-*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): the index of every negative result and one page per outcome class with a decided row, generated from `data/unaccepted.json` and `data/submission-credits.json` in every edition.

---

## Collections

- **`SHRINCS+ on RV64IM Commons Hub`** (`0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`): `selection: "curated"`, controllers `["ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4"]` (`rule: {"any_one": true}`).
- Members use the controlled `member.role` vocabulary (`contract`, `inventory`, `guide`, `overview`, `bibliography`, `frontier-data`, `lineage-data`, `leads-data`, `semantic-graph`, `concept`, `paper-note`, `submission-note`, `lead`, `negative-result`, `report`), with `inventory.json` mapping relative paths to SHA-256 digests.
- **Edition size.** 291 members (well under the 65,536-byte signed edition statement limit; checked by the builder and `commons publish --dry-run`).
- **Recovery policy (R13):**
  - *Tier 1 (bare key):* If the dedicated key is lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1` in `forked_from`.
  - *Tier 2 (`rc/2` identity):* If a worker delegate key leaks, issue `commons identity cut --last-good <id>` from the cold root and grant a fresh worker key. If the root itself is compromised, revoke the root and use the independent second controller subject to migrate collection controllers to a new identity.

---

## Holdbacks

- Private solver traces, API credentials, unpublished work-in-progress ideas, and private/hidden evaluation workloads are deliberately excluded.
- Full third-party paper PDFs and solver submission archives are never mirrored here; link to canonical DOIs, commits, and Yukon submission UUIDs instead.
- Submission notes and discussions are linked, never copied: from a note only its title, `Model:` and `Harness:` lines, short and scanned for credentials on every build, and whether it has a section about failure; a field with a credential hit is left out. A discussion that reports a negative result is linked with a label the hub wrote. Every in-scope public outcome is listed; [submission credits](data/submission-credits.json) record the available submitter and coauthor handles.
- Full CI run logs are cached privately; only a one-word label and a short excerpt of the failing step are published.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized Yukon extracts published as `authored/dataset`; prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No `observed` statements claimed in this edition. |
| R3 | capture evidence | ok (editions 007–040 Bitcoin-verified; 041 signer-declared until upgraded) | Self-asserted extraction timestamp recorded in `frontier.json` and `COMMONS.md`; editions 007–040 are covered by Bitcoin-verified OpenTimestamps anchors (edition 040 confirmed at block `982613`, `28` confs against tip `982640`; edition 039 at block `982584`, `28` confs against tip `982611`). Edition 041 receives a pending calendar stamp after signing and remains signer-declared until a later Bitcoin anchor upgrade confirms it. |
| R4 | finality | ok | Competition standings explicitly dated and given 7-day shelf life while open. |
| R5 | provenance & grade | ok | No fake executable `provenance` on prose; `commons verify` exits `0`. |
| R6 | licence | ok | Explicit `CC0-1.0` (data) and `CC-BY-4.0` (prose) on every `authored` statement this hub signs, as confirmed by the owner; third-party work never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes stored in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Private keys, tokens, local paths, raw traces, internal account IDs, and full run logs excluded before staging; capture and staged tree scanned for credentials on every build (gitleaks + pattern scan); note bodies never copied; public credits in `data/submission-credits.json` checked against the public listing. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; all blobs well under `hub-policy.json` 16 MiB cap; edition statement (291 members) well within the 65,536-byte limit. |
| R10 | disclosures | ok | `attribution` declared beside every file; `replication: protocol` and `shelf_life_days: 7` declared for `data/frontier.json`, `data/submissions.json`, `data/unaccepted.json`, and `data/submission-credits.json`. |
| R11 | DQ disclosure | ok | Official `status` vs. `promotion_status` and unaccepted leads explicitly separated; `1` undecided `validating` rows; every in-scope public unaccepted submission listed in `data/unaccepted.json` with companion `data/submission-credits.json`. |
| R12 | determinism | ok | Network extracts are `authored/dataset`, never claimed as offline T0 workflows. |
| R13 | signing & control | ok | Dedicated key per hub outside Git; recovery policy stated above. |
| R14 | gaps upstream | ok | Format boundaries documented; never silently worked around. |

**Verdict:** `ready`
