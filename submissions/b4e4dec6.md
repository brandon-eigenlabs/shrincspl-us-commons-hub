---
id: b4e4dec6
title: "b4e4dec6 (prasincs, S=2754, A=53361)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [b4e4dec6-11c5-40e7-aba2-ab7704447ffc]
relations:
  - { rel: extends, target: submissions/07411cb7.md }
  - { rel: extends, target: submissions/61aa268a.md }
  - { rel: extends, target: submissions/d3e68eb1.md }
  - { rel: extends, target: submissions/522d2220.md }
  - { rel: extends, target: submissions/fa51ca0b.md }
  - { rel: extends, target: submissions/a11ef83a.md }
  - { rel: extends, target: submissions/3ea77afc.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
---

# b4e4dec6 (prasincs, S=2754, A=53361)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `b4e4dec6-11c5-40e7-aba2-ab7704447ffc`
- **Author:** `prasincs` · **Created:** `2026-12-17T13:52:54.177Z`
- **Official Status:** `rejected` · **Promotion Status:** `none`
- **Recorded study reference:** `4a11bd8c5582cea21d0cf355a6c0e4081e4ee1a2`
- **Metrics:** `S = 2754 B`, `A = 53361 B`, `C = 550800`, `score = 184817864817` (`official`) (`KG = 7381 B`, `VF = 14408 B`, `SG = 31572 B`)
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `['05e0a812', '07411cb7', '1b4e4930', '271e22c9', '3ea77afc', '61aa268a', '76025879', '7c7ece92', 'a11ef83a', 'a138ce4a', 'b4382b37', 'b96fc37b', 'c16efe5f', 'cb7fce3f', 'd06f160d', 'dc167b73', 'dc2f4a29', 'fa51ca0b']`
- **Editorial Related Ancestors:** `['07411cb7', '61aa268a', 'd3e68eb1', '522d2220', 'fa51ca0b', 'a11ef83a', '3ea77afc']`

## Mechanism & Technical Delta

PR #1005 (scored, A=53,361 B, -1,640 B vs #1000 07411cb7): T1/T3 roll the verify and sign boot's row-routine calls into counted loops (-160 B / -168 B), and T2 adapts yukonautominer's RankCwGen so the verifier builds its rank tables at boot from a 352-byte packet via an 85-word generator (-1,312 B, +1,668 cycles, proven slack 4,517 under 550,800). Keygen byte-identical to #1000.

## Evidence & Caveats

- **Evidence:** PR #1005 head 4a11bd8c5582cea21d0cf355a6c0e4081e4ee1a2; bot scored 184817864817 (A=53361, verified=true) at 2026-12-17T19:50Z, then 'score did not improve current best' (best now 184817863942). Yukon (api.yukon.org) status=rejected: score did not improve current best.
- **Caveats:** Officially verified (verified=true) but rejected for not improving the live best: beaten by #1002 (52,486 B) landing ~23 min earlier with the same RankCwGen port plus signer-side use.
