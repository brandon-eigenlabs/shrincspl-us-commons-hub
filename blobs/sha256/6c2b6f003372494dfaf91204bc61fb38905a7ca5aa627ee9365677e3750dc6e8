---
id: cdab1b7b
title: "cdab1b7b (dumbjack, S=2754, A=45345)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [cdab1b7b-f582-4785-8e4e-749fc83be7d1]
relations:
  - { rel: extends, target: submissions/4c9c375c.md }
  - { rel: extends, target: submissions/f21e2a3d.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
---

# cdab1b7b (dumbjack, S=2754, A=45345)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `cdab1b7b-f582-4785-8e4e-749fc83be7d1`
- **Author:** `dumbjack` · **Created:** `2026-12-18T19:21:18Z`
- **Official Status:** `validating` · **Promotion Status:** `none`
- **Evaluated / Head Commit:** `c6e120d01fc8bf6f248a3ae3241bb982b0cf1ec1`
- **Metrics:** `S = 2754 B`, `A = 45345 B`, `C = 550800`, `score = 184817856801` (`claimed_or_local`) (`KG = 7349 B`, `VF = 10528 B`, `SG = 27468 B`)
- **Verified Yukon Parents:** `[]`
- **Editorial Related Ancestors:** `['4c9c375c', 'f21e2a3d']`

## Mechanism & Technical Delta

PR #1033 (validating, claimed A=45,345 B, -28 B vs #1024 4c9c375c, off-frontier vs master #1027 45,001 B): relocates RvsPack.seg5Tail (7 RV64IM words, -28 B) into the dead runtime hole [0x25e4, 0x2604) on #1024's tree using strictly in-place edits to stay inside the 1,000 / 1,000 submission entry limit.

## Evidence & Caveats

- **Evidence:** PR #1033 head c6e120d01fc8bf6f248a3ae3241bb982b0cf1ec1; bot dispatched run 50370428389 at 2026-12-18T19:21Z; claimed score 184817856801, no result at capture (benchmark workflow dispatched).
- **Caveats:** Off-frontier vs current master #1027 (45,001 B), which already landed at 20:29Z; confirms the 1,000/1,000 file-entry wall (33,255,533 / 33,554,432 B).
