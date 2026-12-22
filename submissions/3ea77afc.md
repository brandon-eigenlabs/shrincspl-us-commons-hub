---
id: 3ea77afc
title: "3ea77afc (PiHiker, S=2754, A=70628)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [3ea77afc-8b0b-46f6-9adb-023fca63544d]
relations:
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/s2755-saturation-bounds.md }
---

# 3ea77afc (PiHiker, S=2754, A=70628)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `3ea77afc-8b0b-46f6-9adb-023fca63544d`
- **Author:** `PiHiker` · **Created:** `2026-12-16T17:01:19.891Z`
- **Official Status:** `accepted` · **Promotion Status:** `promoted`
- **Contract commit (official metrics):** `3a035605deb22d0ef7f6c17bbbe36fd54a9a3392`
- **Metrics:** `S = 2754 B`, `A = 70628 B`, `C = 550800`, `score = 184817882084` (`official`) (`KG = 10628 B`, `VF = 22432 B`, `SG = 37568 B`)
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `['05e0a812', '1b4e4930', '76025879', 'b4382b37', 'cb7fce3f', 'd06f160d']`
- **Editorial Related Ancestors:** `[]`

## Mechanism & Technical Delta

PR #984 (PROMOTED @ 33ddd685, 23:53:33Z, score 184,817,882,084, -307,940 B vs #976): Unifies #976/#978/#982/#981/#979 ideas — 136w transform gen in both KG & Sign, RLE rank-pairs (1,888->10,288 B), sliding-window fold dictionary (4,064->8,400 B SG / 1,264->3,504 B VF), 34,096 B DP recurrence in Sign/Verify, shared Sign chain walks

## Evidence & Caveats

- **Evidence:** Yukon officialMetrics.contractCommit 3a035605deb22d0ef7f6c17bbbe36fd54a9a3392 at score publication 2026-12-16T23:53:12.437Z. Promotion status promoted. Separate promotion reference 33ddd685ff36791510c99912a6533bf65b6c2213.
- **Caveats:** Officially promoted/accepted milestone on master; superseded by lower S=2,754 A-size.
