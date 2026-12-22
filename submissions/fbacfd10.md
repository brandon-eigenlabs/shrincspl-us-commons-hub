---
id: fbacfd10
title: "fbacfd10 (Sikloon-btc, S=2755, A=30654)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [fbacfd10-352b-4f4e-81e0-8bc1484c002b]
relations:
  - { rel: extends, target: submissions/960cfdbe.md }
  - { rel: implements, target: concepts/s2755-saturation-bounds.md }
  - { rel: implements, target: concepts/wots-plus-c-zero-counters.md }
  - { rel: implements, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# fbacfd10 (Sikloon-btc, S=2755, A=30654)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `fbacfd10-352b-4f4e-81e0-8bc1484c002b`
- **Author:** `Sikloon-btc` · **Created:** `2026-12-15T06:57:43.141Z`
- **Previous study credit:** `jccombrink-spec`. The captured Yukon username differs. Identity continuity is unconfirmed.
- **Official Status:** `cancelled` · **Promotion Status:** `none`
- **Recorded study reference:** `47a59c225909bfd2e584fd82b794d0501b014be6`
- **Metrics:** `S = 2755 B`, `A = 30654 B`, `C = 551000`, `score = 184884950974` (`claimed_or_local`) (`KG = 5708 B`, `VF = 7825 B`, `SG = 17121 B`)
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Editorial Related Ancestors:** `['960cfdbe']`

## Mechanism & Technical Delta

Cuts M_FTS salt-retry cap from 66,000,000 to 37,277,696 (0x238D000, single lui load, -4 B), freeing 7.47B cycles (~11% of 2^36, 99.75% -> 88.9%) in SkelParams/NumSheet/Next60Num/BudHard/IfaceSign, plus 9w precomputed-leaf test removal and 41w TreeAllK keygen specialization (-240 B vs 960cfdbe); cancelled by submitter after Hybrid-VM entries outpaced native lines

## Evidence & Caveats

- **Evidence:** PR #933 head 47a59c225909bfd2e584fd82b794d0501b014be6; Yukon status=cancelled (not promoted to master).
- **Caveats:** Non-promoted / validating / closed queue entry; claimed score is not official standing.
