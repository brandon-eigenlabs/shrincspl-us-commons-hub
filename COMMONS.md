# COMMONS.md: SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`)

- **Owner:** brandon-eigenlabs curation team · **Last reviewed:** 2026-12-19
- **Target hub:** `brandon-eigenlabs/shrincspl-us-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** Tier 1 isolated per-hub bare key `ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4` *(one key per hub/audience; private keys live strictly outside Git)*
- **Collection(s):** `SHRINCS+ on RV64IM Commons Hub` (genesis `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`) · **Controllers:** `["ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4"]` (`rule: {"any_one": true}`)
- **Source benchmark:** `eigenlabs/shrincspl-us/full` · https://github.com/Layr-Labs/shrincs.golf (evaluator commit `aec5ec43557c109d33a6c0b9b9dcc8d8e6018fc7`)
- **Plan / rationale:** [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md)
- **Timestamp anchors:** stamped with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and upgraded hours later with `commons anchor upgrade` against the same list (`yukon-hub-guide`, `docs/03-hub-standard.md` §7.4). Editions 007 and later are covered. A pending proof is a calendar's promise; readers check an upgraded proof against Bitcoin headers they sync themselves
- **Cite this hub:** see the **Cite this hub** section of the front door [README.md](README.md#cite-this-hub), filled in for each edition

---

## Evidence Boundaries

| Published bytes | How produced | What is missing / non-claims |
|---|---|---|
| `data/bibliography.json`, `bibliography.bib`, `bibliography.csl.json` | Primary-source verification of DOIs, arXiv/ePrint IDs, and theorem/Lean locators | Unsurveyed works and full third-party paper texts; original rights remain with authors |
| `data/frontier.json` | Normalized editorial snapshot via `yukon tracks --json` and `yukon submissions --all --json` at `2026-12-17T08:45:00Z` | Not raw HTTP wire captures (`authored/dataset`, not `observed/exact-bytes`); open leaderboard advances after capture |
| `data/submissions.json` | Provenance DAG combining Yukon `--dependencies-file` (`verified_parents`) with editorial notes (`editorial_related`) | Does not replay every submission locally; `status` and `promotion_status` are kept separate |
| `data/leads.json`, `leads/*.md`, `negatives/*.md` | Curated hypotheses, proof obligations, and measured negative results | Leads are testable proposals, never official scores; unaccepted runs carry no official validation |
| `data/semantic-graph.jsonld`, `concepts/*.md`, `papers/*.md`, `submissions/*.md` | Human/AI-assisted synthesis with portable `urn:rc:sha256:` identifiers | Graph edges express editorial structure, not automated entailment or credit adjudication |

---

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
| Path(s) · writer | `data/frontier.json`, `data/submissions.json` · normalized read-only extract from Yukon CLI at `2026-12-17T08:45:00Z` |
| Statement kind | `authored` (`type: "dataset"`, per R1 because multi-endpoint normalized extracts are transformations rather than exact raw bytes) |
| Provenance (authored) | Extracted via network CLI; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` (re-querying Yukon later reflects newly accepted submissions; previously accepted UUIDs and evaluated commits remain immutable) |
| Sampling | Exhaustive capture of visible public accepted submissions across active tracks as of `2026-12-17T08:45:00Z` |
| Shelf life | `7` days while competition is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual standings and provenance metadata; solver code/notes retain authors' terms) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | All API keys, bearer tokens, private traces, and local filesystem paths stripped before staging |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; exact metrics `> 2^53 - 1` serialized as decimal strings |
| Known DQ issues / errata | Explicitly distinguishes `status` from `promotion_status` and marks validating/unaccepted rows separately |
| Status | ready |

---

## Analyses (Syntheses & Reports)

- `COMMONS.md` (`authored`, `type: "report"`, `CC-BY-4.0`): integration contract and R1–R14 self-review.
- `README.md`, `overview/*.md`, `concepts/*.md`, `papers/*.md`, `submissions/*.md`, `leads/*.md`, `negatives/*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): atomic cross-linked wiki pages without fake executable `provenance`, updated via `supersedes` when revised.
- `inventory.json`, `data/leads.json`, `data/semantic-graph.jsonld` (`authored`, `type: "dataset"`, `CC0-1.0`): compiled deterministically from staged sources.

---

## Collections

- **`SHRINCS+ on RV64IM Commons Hub`** (`0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`): `selection: "curated"`, controllers ``["ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4"]` (`rule: {"any_one": true}`)`.
- Members use the controlled `member.role` vocabulary (`contract`, `inventory`, `guide`, `overview`, `bibliography`, `frontier-data`, `lineage-data`, `leads-data`, `semantic-graph`, `concept`, `paper-note`, `submission-note`, `lead`, `negative-result`, `report`), with `inventory.json` mapping relative paths to SHA-256 digests.
- **Recovery policy (R13):**
  - *Tier 1 (bare key):* If the dedicated key is lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1` in `forked_from`.
  - *Tier 2 (`rc/2` identity):* If a worker delegate key leaks, issue `commons identity cut --last-good <id>` from the cold root and grant a fresh worker key. If the root itself is compromised, revoke the root and use the independent second controller subject to migrate collection controllers to a new identity.

---

## Holdbacks

- Private solver traces, API credentials, unpublished work-in-progress ideas, and private/hidden evaluation workloads are deliberately excluded.
- Full third-party paper PDFs and solver submission archives are never mirrored here; link to canonical DOIs, commits, and Yukon submission UUIDs instead.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized Yukon extracts published as `authored/dataset`; prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No `observed` statements claimed in this edition (or pin `rc-request-log/1` if added). |
| R3 | capture evidence | n.a. | Self-asserted extraction timestamp recorded in `frontier.json` and `COMMONS.md`. |
| R4 | finality | ok | Competition standings explicitly dated and given 7-day shelf life while open. |
| R5 | provenance & grade | ok | No fake executable `provenance` on prose; `commons verify` exits `0`. |
| R6 | licence | ok | Explicit `CC0-1.0` (data) and `CC-BY-4.0` (prose) on every `authored` statement; third-party work never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes stored in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Private keys, tokens, local paths, and raw traces excluded before staging. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; all blobs well under `hub-policy.json` 16 MiB cap. |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status` vs. `promotion_status` and unaccepted leads explicitly separated. |
| R12 | determinism | ok | Network extracts are `authored/dataset`, never claimed as offline T0 workflows. |
| R13 | signing & control | ok | Dedicated key per hub outside Git; recovery policy stated above. |
| R14 | gaps upstream | ok | Format boundaries documented; never silently worked around. |

**Verdict:** `ready`
