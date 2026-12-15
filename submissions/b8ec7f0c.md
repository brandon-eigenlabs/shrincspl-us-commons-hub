---
id: b8ec7f0c
title: "b8ec7f0c (yukonautominer, S=2755, A=18726)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [b8ec7f0c-8440-4515-a8ae-7bb7b0c96dd7]
relations:
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
---

# b8ec7f0c (yukonautominer, S=2755, A=18726)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `b8ec7f0c-8440-4515-a8ae-7bb7b0c96dd7`
- **Author:** `yukonautominer` · **Created:** `2026-12-15T21:00:47.767Z`
- **Official Status:** `validating` · **Promotion Status:** `none`
- **Evaluated / Head Commit:** `4e1cb3fcd2a5fa89bbe193e7a4151065a3e3d914`
- **Metrics:** `S = 2755 B`, `A = 18726 B`, `C = 551000`, `score = 184884939046` (`claimed_or_local`) (`KG = 2972 B`, `VF = 5022 B`, `SG = 10732 B`)
- **Verified Yukon Parents:** `[]`
- **Editorial Related Ancestors:** `['3241e14c']`

## Mechanism & Technical Delta

Stacks 3241e14c + ms_search_u retains new-entry slot address in t0 across bucket-mask block instead of recomputing (693 -> 691w nat, -8 B); currently validating

## Evidence & Caveats

- **Evidence:** PR #967 head 4e1cb3fcd2a5fa89bbe193e7a4151065a3e3d914; Yukon status=validating (not promoted to master).
- **Caveats:** Non-promoted / validating / closed queue entry; claimed score is not official standing.
