# COMMONS.md: SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`)

- **Owner:** brandon-eigenlabs curation team · **Last reviewed:** 2026-12-26
- **Target hub:** `brandon-eigenlabs/shrincspl-us-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** Tier 1 isolated per-hub bare key `ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4` *(one key per hub/audience; private keys live strictly outside Git)*
- **Collection(s):** `SHRINCS+ on RV64IM Commons Hub` (genesis `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`) · **Controllers:** `["ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4"]` (`rule: {"any_one": true}`)
- **Source benchmark:** `eigenlabs/shrincspl-us/full` · https://github.com/Layr-Labs/shrincs.golf (evaluator commit `aec5ec43557c109d33a6c0b9b9dcc8d8e6018fc7`)
- **Plan / rationale:** [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md)
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by hub owner
- **Timestamp anchors:** stamped with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and upgraded hours later with `commons anchor upgrade` against the same list (`yukon-hub-guide`, `docs/03-hub-standard.md` §7.4). Editions 007 through 021 have Bitcoin-verified anchors (edition 021 confirmed at Bitcoin block **`981712`** with `37` confirmations in anchor `4b84d61fa0e314bfc47eae8031e736e5acb43ddf0924904a712a861a28c40c11`, upgrading pending `91e30bca...`, `quality: bitcoin`, `time_state: verified`, upgraded `2026-12-26T22:43Z`, commit `45d0a218`, CI run `52019782423` green). Edition 022 receives a pending OpenTimestamps attestation immediately after signing and remains signer-declared until a later `commons anchor upgrade` confirms it in Bitcoin. A pending proof is a calendar's promise; readers check an upgraded proof against Bitcoin headers they sync themselves.
- **Sourcing.** The listing covers all visible statuses (`accepted`, `rejected`, `failed`, `cancelled`, `validating`, `received`, `review`). For attribution, the Hub refreshed `yukon attribution show` at `2026-12-26T22:43:26Z` using the explicit selection rule of the **`21` most recent submissions by `createdAt` descending** (every entry from `2026-12-24T18:31Z` / `25966d1c` onward, spanning the full post-edition-015 window plus all four new edition-022 validating contenders): `17` returned attribution JSON (`8cab5639`, `7ff2c706`, `5bdb7777`, `2c7aa6c6`, `26b7163b`, `e94c1d73`, `d4bb1660`, `7e07f3ca`, `ef3a64d3`, `0cbba71d`, `34a6816b`, `8ca41e3b`, `20b26a0a`, `f007fd0f`, `acdc275d`, `0816116c`, `25966d1c` — `2` newly returning non-404 attribution JSON beyond edition 021: newly failed `7ff2c706` [which returned HTTP `404` while validating in edition 021; now `declaration: provided`, `12` pending dependencies, `0` accepted edges] and newly validating `8cab5639` [`declaration: provided`, `13` pending dependencies, `0` accepted edges]; all `17` returned `0` accepted edges), while `4` third-party entries returned HTTP `404` and are not counted: `3` `validating` (`54943224`, `e3c7bd27`, `eeaa3342`) and `1` `cancelled` (`6a8e328b`). Observed endpoint access behavior distinguishes own-account vs third-party visibility: own-account validating/cancelled entries (`8cab5639`, `e94c1d73`, and earlier `5bdb7777` while validating) return attribution JSON to their authenticated submitting account; currently undecided third-party `validating` entries (`54943224`, `e3c7bd27`, `eeaa3342`) return HTTP `404` while validating (matching the earlier access pattern observed on historical runs `7ff2c706` and `2c7aa6c6`, both of which returned HTTP `404` while validating and later returned attribution JSON once they settled as `failed`); and third-party `cancelled` `6a8e328b` continues to return HTTP `404` even after cancellation. Retained earlier capture checks bring the cumulative count to `484` unique records with non-404 attribution responses checked across editions 014–022 (`482` through edition 021 + `2` new in edition 022 [`7ff2c706`, `8cab5639`]), with zero accepted attribution edges observed on those checked records; older unrefreshed records were not re-queried in edition 022. No open Hub issues or pull requests (including credit PRs) were pending. Yukon Discussions were disabled.
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (pinned in `hub-check.yml`), built against `yukon-hub-guide` at `79f5fe5a71268bc251668dcfc336679833191c8c`.

---

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-022) (pinned wiki tag: `wiki-022`, paired store tag: `edition-022`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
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
| `data/frontier.json` | Normalized editorial snapshot via `yukon benchmark show --json` and `yukon submissions --all --json` at `2026-12-26T22:43:26Z` | Not raw HTTP wire captures (`authored/dataset`, not `observed/exact-bytes`); open leaderboard advances after capture |
| `data/submissions.json` | Provenance DAG combining attribution edges that Yukon accepted (`verified_parents`) with editorial notes (`editorial_related`); `model` and `harness` from each note's first lines; every `S = 2,753 B` node carrying per-image byte splits marks `"componentBytesScope": "submitter-reported"` | Does not list a dependency that is only declared as a parent (zero accepted edges observed across the 17 refreshed + retained earlier checks at `2026-12-26T22:43:26Z`; case studies list declared dependencies apart, as declared); does not replay every submission locally; `status` and `promotion_status` are kept separate |
| `data/leads.json`, `leads/*.md` | Curated hypotheses, proof obligations, and the limits found inside open leads | Leads are testable proposals, never official scores |
| `data/submission-credits.json` | Public submitter and coauthor handles for all 700 unaccepted outcomes, joined by full submission ID and checked against the same listing via `scripts/submission_credits.py --check` | Credit records who submitted or coauthored the work. It assigns no blame for an outcome. |
| `data/unaccepted.json` | Every in-scope public submission on this track that Yukon did not accept, from `yukon submissions --all --json` at `2026-12-26T22:43:26Z` (statuses captured: `rejected`, `failed`, `cancelled`, `validating`; `received` and `review` checked and empty), each in one outcome class by its status and the form of its reason | A rejection can carry an official score. A failed evaluation alone cannot settle the approach. `yukon-commons-unaccepted/1` sets `additionalProperties: false` on rows, so per-row log-source classification metadata stays in private `runlog-labels.json` and is summarized in `COMMONS.md`. |
| `data/negatives.json`, `negatives/README.md`, `negatives/*.md` | The register and pages of every negative result the hub states or links: its own measured dead ends, the limits inside open leads, negative results reported in public (linked with the hub's own labels, not measured), one page per outcome class with a decided row | An outcome page is `refuted-negative` only where every row carries an official value and the platform's outcome settles its claim, and then for that claim only; the reason for a cancellation that the platform does not state is marked "probably"; a failure cause it does not state is left unstated |
| `data/semantic-graph.jsonld`, `concepts/*.md`, `papers/*.md`, `submissions/*.md` | Human/AI-assisted synthesis with portable `urn:rc:sha256:` identifiers | Graph edges express editorial structure, not automated entailment or credit adjudication |

---

## Edition 022 capture

The 1,076 public submissions comprise 376 accepted, 374 cancelled, 219 rejected, 103 failed, and 4 validating (`0` received, `0` review). The baseline is separate. Promoted `#1` leader is now [`5bdb7777`](submissions/5bdb7777.md) (`hashsmasher420`, PR `#1121`, `contractCommit` `f0a181d50df7e994bacb716d7af5ffe62f6e1b3a`, official `S = 2,753 B, A = 34,713 B, C = 550,600`, score `184,750,737,305`, `-9,527 B` / `-21.53%` vs previous leader [`d4bb1660`](submissions/d4bb1660.md) and `-10,923 B` / `-23.94%` vs direct base [`0816116c`](submissions/0816116c.md)). Since edition 021, the other validating entry `7ff2c706` (`prasincs`, PR `#1122`, claiming `A = 44,115 B`, run `51963984882`, job `160663421124`, artifact `17924848199`, decided `2026-12-26T17:23:26.911Z`) resolved as `failed` at step `Benchmark`: Lake built all `3,902` jobs cleanly before Comparator's Lean default-kernel replay rejected `ShrincsGolfCandidate.S2769.Machine.Survive.verifyCore_at._proof_1_1` (`lean-error`, `0` OOM in `.work-vm-console.log`). Four new `S = 2,753 B` contenders are validating at capture: `54943224` (`terrapinelf`, PR `#1123`, created `2026-12-26T18:00:55.306Z`, note-claiming `A = 44,188 B` — overtaken), `e3c7bd27` (`jackylee0424`, PR `#1124`, created `2026-12-26T18:17:08.345Z`, claiming `A = 34,705 B` / score `184,750,737,297`, `-8 B` vs `5bdb7777`), `eeaa3342` (`newjordan`, PR `#1125`, created `2026-12-26T19:09:15.509Z`, note-claiming `A = 43,760 B` — overtaken), and `8cab5639` (`hashsmasher420`, PR `#1126`, created `2026-12-26T21:59:52.607Z`, claiming `A = 32,553 B` / score `184,750,735,145`, `-2,160 B` vs `5bdb7777`). The 153 case studies and 199 lineage nodes include all thirteen promoted `S = 2,753 B` milestones (`ea9edac5` through `5bdb7777`).

The Hub holds public GitHub Actions log evidence for all 103 failed runs on `Layr-Labs/shrincs.golf`: 96 verifier artifacts (`59` whose classifying evidence came from `verify.log` — including `7ff2c706` and `7e07f3ca`, whose `.work-vm-console.log` files were also inspected and confirmed `0` OOM kills — plus `37` whose classifying evidence came from `verify.log + .work-vm-console.log`, covering the `21` `comparator` and `16` `lean` cgroup OOM kills) and 7 job logs (103 of 103 read; latest log read `2026-12-26T22:45:00Z`, `+1` new failed run in edition 022). Breakdown is `38` `out-of-memory` (`21` `comparator` + `16` `lean` + `1` earlier), `24` `infrastructure`, `15` `lean-error`, `14` `unknown`, `8` `timeout`, `3` `policy`, and `1` `crash`. The [outcome data](data/unaccepted.json) preserve the platform reason separately from the Hub's reading of the log. Companion [`data/submission-credits.json`](data/submission-credits.json) records public submitter and coauthor handles for all 700 unaccepted outcomes (verified against the same listing with `submission_credits.py --check`), and every outcome table links directly to `https://api.yukon.org/api/submissions/<uuid>`.

## Edition 013–021 corrections (preserved)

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
| Growth · size | Immutable snapshots linked by `supersedes` across editions; `< 200 KiB` |
| Known DQ issues / errata | Record any preprint-vs-proceedings year discrepancies here |
| Status | ready |

### `frontier-and-lineage` (`data/frontier.json`, `data/submissions.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/frontier.json`, `data/submissions.json` · normalized read-only extract from Yukon CLI at `2026-12-26T22:43:26Z` |
| Statement kind | `authored` (`type: "dataset"`, per R1 because multi-endpoint normalized extracts are transformations rather than exact raw bytes) |
| Provenance (authored) | Extracted via network CLI; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` (re-querying Yukon later reflects newly accepted submissions; previously accepted UUIDs and evaluated commits remain immutable) |
| Sampling | Complete accepted standings (376 accepted + baseline) and a curated lineage selection (199 nodes) as of `2026-12-26T22:43:26Z` |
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
| Path(s) · writer | `data/unaccepted.json` (normalized read-only extract at `2026-12-26T22:43:26Z`, one row per line), `data/submission-credits.json` (public handles from the same listing), `data/negatives.json` (curated register) |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Extracted via network CLI and curated; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` for `data/unaccepted.json` and `data/submission-credits.json` (Yukon decides `received`, `validating` and `review` rows later); not declared for the register, like `data/leads.json` |
| Sampling | Every in-scope public unaccepted submission on `eigenlabs/shrincspl-us/full` visible at `2026-12-26T22:43:26Z`, all statuses (700 rows, `4` undecided `validating`). No owner-approved publication restrictions or credit PR omissions applied |
| Shelf life | `data/unaccepted.json` and `data/submission-credits.json`: `7` days while competition is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual outcomes and public credit metadata; solver code and notes retain their authors' terms and are linked, not copied) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | Only structured fields, a note's title, `Model:` and `Harness:` lines, short and scanned for credentials, and whether its headings name a section about failure; never a note's body or a discussion's text or title; run-log excerpts of the failing step only, scanned for credentials, with paths and incidental handles taken out. Public submitter and coauthor handles come from the listing in `data/submission-credits.json`, joined by submission ID. No contact details or internal account IDs |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; one page per outcome class that holds a decided row, never one per submission |
| Known DQ issues / errata | Outcome classes come from the form of `rejectionReason`, since Yukon has no structured failure field. The Hub holds log readings for all 103 failed runs (`run_logs_source` records the retrieval window). `gh run view --log-failed` labels every line `UNKNOWN STEP` on this challenge's runners, so the evidence is the run's `verifier-logs` artifact (`verify.log` plus `.work-vm-console.log` for cgroup OOM kills) or the failing job's log from the jobs API. Full logs stay private with the capture copies and are not published |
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
- **Edition size.** 254 members (well under the 65,536-byte signed edition statement limit; checked by the builder and `commons publish --dry-run`).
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
| R3 | capture evidence | ok (editions 007–021 Bitcoin-verified; 022 signer-declared until upgraded) | Self-asserted extraction timestamp recorded in `frontier.json` and `COMMONS.md`; editions 007–021 are covered by Bitcoin-verified OpenTimestamps anchors (edition 021 confirmed at block `981712`, `37` confs). Edition 022 receives a pending calendar stamp after signing and remains signer-declared until a later Bitcoin anchor upgrade confirms it. |
| R4 | finality | ok | Competition standings explicitly dated and given 7-day shelf life while open. |
| R5 | provenance & grade | ok | No fake executable `provenance` on prose; `commons verify` exits `0`. |
| R6 | licence | ok | Explicit `CC0-1.0` (data) and `CC-BY-4.0` (prose) on every `authored` statement this hub signs, as confirmed by the owner; third-party work never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes stored in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Private keys, tokens, local paths, raw traces, internal account IDs, and full run logs excluded before staging; capture and staged tree scanned for credentials on every build (gitleaks + pattern scan); note bodies never copied; public credits in `data/submission-credits.json` checked against the public listing. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; all blobs well under `hub-policy.json` 16 MiB cap; edition statement (254 members) well within the 65,536-byte limit. |
| R10 | disclosures | ok | `attribution` declared beside every file; `replication: protocol` and `shelf_life_days: 7` declared for `data/frontier.json`, `data/submissions.json`, `data/unaccepted.json`, and `data/submission-credits.json`. |
| R11 | DQ disclosure | ok | Official `status` vs. `promotion_status` and unaccepted leads explicitly separated; `4` undecided `validating` rows tracked in data only; every in-scope public unaccepted submission listed in `data/unaccepted.json` with companion `data/submission-credits.json`. |
| R12 | determinism | ok | Network extracts are `authored/dataset`, never claimed as offline T0 workflows. |
| R13 | signing & control | ok | Dedicated key per hub outside Git; recovery policy stated above. |
| R14 | gaps upstream | ok | Format boundaries documented; never silently worked around. |

**Verdict:** `ready`
