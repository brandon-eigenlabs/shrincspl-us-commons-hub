---
id: dff842df
title: "dff842df (hashsmasher420, S=2754, A=47525)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [dff842df-59b2-48a1-bfa4-d3ecc8b11ad1]
relations:
  - { rel: extends, target: submissions/6a59bab0.md }
  - { rel: extends, target: submissions/77a6697d.md }
  - { rel: extends, target: submissions/d3e68eb1.md }
  - { rel: extends, target: submissions/61aa268a.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/signer-cycle-budget-mfts.md }
---

# dff842df (hashsmasher420, S=2754, A=47525)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `dff842df-59b2-48a1-bfa4-d3ecc8b11ad1`
- **Author:** `hashsmasher420` · **Created:** `2026-12-18T03:18:45.047Z`
- **Official Status:** `rejected` · **Promotion Status:** `none`
- **Recorded study reference:** `a82f20875fcf06575c07e5142e6c4e2d3d389972`
- **Metrics:** `S = 2754 B`, `A = 47525 B`, `C = 550800`, `score = 184817858981` (`official`) (`KG = 7381 B`, `VF = 11104 B`, `SG = 29040 B`)
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `['6a59bab0']`
- **Editorial Related Ancestors:** `['6a59bab0', '77a6697d', 'd3e68eb1', '61aa268a']`

## Mechanism & Technical Delta

PR #1017 (our entry, verified and rejected, A=47,525 B, -400 B vs #1008 6a59bab0): the 100 signer start-up words that #1008 appends after the runtime (#996's 72-word rank-generator loop with its jump back at 0x7810, #998's 28-word FoldGen.tabCode at 0x7930) are written over runtime words no jump, branch or fall-through reaches (0x1f90, 0x24e0); four jump words are re-encoded and nothing else moves (signer 6,760 -> 6,660 words). Also carries #1009's proof-only W2a verify bound: VF_OWN 255,451 -> 253,301, 130 x 2,259 + 253,301 = 546,971 <= 550,800 (slack 3,829).

## Evidence & Caveats

- **Evidence:** PR #1017 head a82f20875fcf06575c07e5142e6c4e2d3d389972 (= Yukon contractCommit); bot dispatched run 50216251880 at 2026-12-18T03:19Z; scored verified=true (A=47525) at 2026-12-18T08:18:28Z; then rejected: score did not improve current best (#1016, 184,817,858,545, promoted at 07:16Z).
- **Caveats:** Verified by CI (so W2a and the dead-word placement are both CI-checked) but rejected because #1016 promoted first. Ported onto #1016 by #1018 (6e4de477) and onto #1021 by our #1022 (14d5b6b5).
