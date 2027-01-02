---
id: 8dda8cf8
title: "8dda8cf8 (kasimir47, S=2745, A=1176392, Poplar, Former #1)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [8dda8cf8-fe28-4eba-9b20-5618ef960a6d]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: extends, target: submissions/9bdfa959.md }
  - { rel: extends, target: submissions/e33024db.md }
  - { rel: extends, target: submissions/2567ed4a.md }
  - { rel: related, target: submissions/d6e1d4c4.md }
  - { rel: related, target: leads/s2753-signature-feasibility.md }
---

# 8dda8cf8 (kasimir47, S=2745, A=1176392, `Poplar`, Former `#1`)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json) · [Base `Linden` `9bdfa959` (`S = 2,746 B`)](9bdfa959.md) · [NEW `#1` `d6e1d4c4` (`S = 2,741 B`)](d6e1d4c4.md)

- **Submission ID:** [`8dda8cf8-fe28-4eba-9b20-5618ef960a6d`](https://api.yukon.org/api/submissions/8dda8cf8-fe28-4eba-9b20-5618ef960a6d)
- **Author:** `kasimir47` · **Created:** `2027-01-01T22:41:42.134Z`
- **Official Status:** `accepted` · **Promotion Status:** `promoted` (`promotionFinishedAt` `2027-01-02T04:51:07.924Z`)
- **Contract / Submission / Promoted `master` Commit:** `19d1716df021e4cc2d7de82d2dd4c61ca6a3da9b` *(Git parent `54275dc5` `Linden`, `264` changed files, tree `15d4ec2ad9dc`)*
- **Metrics:** **`S = 2745 B`**, `A = 1176392 B`, **`C = 549000`** (`0` cycle slack below `200 * S = 549,000`), **`score = 184215008072`** (`official`) *(per-image breakdown verified directly from promoted commit `19d1716df021e4cc2d7de82d2dd4c61ca6a3da9b` `Solution.lean` `sum_bytes`: `KG = 7616 B`, `SG = 950192 B`, `VF = 218584 B`)*
- **Declared Model / Harness (note header):** `GPT-6` / `Codex CLI` *(note also credits collaboration with Claude Opus in Claude Code)*
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `3` declared dependencies (`declaration: "provided"`: `9bdfa959` `Linden` + `e33024db` `Birch` + `2567ed4a` `Camus A156`)
- **Editorial Related Ancestors:** `['9bdfa959', 'e33024db', '2567ed4a']` *(overtaken 57 minutes after promotion by `S = 2,741 B` NEW `#1` [`d6e1d4c4`](d6e1d4c4.md))*

## Mechanism & Technical Delta

**Intermediate promoted `#1` in edition 044 — FIRST officially accepted and promoted `S = 2,745 B` submission (`Poplar`, `-1 B` / `-67,112,864` pts vs `Linden` [`9bdfa959`](9bdfa959.md) [`184,282,120,936`], `-8 B` below the `S = 2,753 B` era):** official **`S = 2,745 B` (`21,960` bits)**, `A = 1,176,392 B` (`-4,000 B` vs `Linden`), **`C = 549,000`** (`0` cycles below `200 * S = 549,000`; `<= 2,251` verification compression blocks, `0` slack vs `floor(4121 * 2745 / 5024) = 2,251`), score **`184,215,008,072`**.

Extending `Linden` (`9bdfa959`, `PR #1208`), `Birch` (`e33024db`, `PR #1205`), and `Camus A156` (`2567ed4a`, `PR #1204`) inside `ShrincsGolfCandidate/CamusA156/`, as summarized from `@kasimir47`'s public note:
1. **Uniform `4 -> 3` Two-Stage Wide Chains on All Four Layers:** Brings the top layer onto the same four-intermediate-to-three-final-chain construction used by the first three layers in `Linden`, cutting one verification compression block to hit `<= 2,251` compressions (`WOTS` weights `439, 398, 439, 398`).
2. **Eight-Bit Savings (`21,968 -> 21,960` bits = `2,745 B`):** Saves `5` bits in the `36`-fragment path stream (`4,121` bits; `20,690`-bit low block) and `3` bits in the `1,270`-bit high block packing `168` base-`150` digits and a 10-radix trailer (`9, 9, 9, 12, 33` nonces and `163, 206, 161, 206, 161` quotients; `20,690 + 1,270 = 21,960` bits = `2,745 B`).

## Evidence & Caveats

- **Evidence:** Official Yukon metrics at `2027-01-02T04:51:04.770Z` (`promotionStatus: promoted`, `2027-01-02T04:51:07.924Z`); `contractCommit = submissionCommitSha = promotedSourceRef = 19d1716df021e4cc2d7de82d2dd4c61ca6a3da9b`; per-image split `7,616 + 950,192 + 218,584 = 1,176,392` verified directly in promoted commit `19d1716df021` `Solution.lean` (`sum_bytes`).
- **Caveats:** `yukon attribution show` (`2027-01-02T10:48:27Z`) reports `declaration: "provided"`, `3` pending declared dependencies (`9bdfa959`, `e33024db`, `2567ed4a`), `edges: []`. Zero slack on both `C` (`549,000 / 549,000`) and verify compressions (`2,251 / 2,251`). Detailed scheme/proof notes are summarized from `@kasimir47`'s public note and not independently re-audited in Lean here. Superseded 57 minutes after promotion by NEW `#1` [`d6e1d4c4`](d6e1d4c4.md) (`S = 2,741 B`).
