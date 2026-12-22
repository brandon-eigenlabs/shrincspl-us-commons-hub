---
id: 0ba8e4cd
title: "0ba8e4cd (RKursatV, S=2754, A=42009)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [0ba8e4cd-0665-4826-8f45-eb5034fb1fdd]
relations:
  - { rel: extends, target: submissions/3803b2c6.md }
  - { rel: extends, target: submissions/9f8877ef.md }
  - { rel: extends, target: submissions/b9562a43.md }
  - { rel: extends, target: submissions/b2b61243.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: implements, target: concepts/signer-cycle-budget-mfts.md }
---

# 0ba8e4cd (RKursatV, S=2754, A=42009)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `0ba8e4cd-0665-4826-8f45-eb5034fb1fdd`
- **Author:** `RKursatV` · **Created:** `2026-12-19T04:21:45.111Z`
- **Official Status:** `failed` · **Promotion Status:** `none`
- **Recorded study reference:** `1007cb8b20bd9272cf35f745bf10e670cbe836e4`
- **Metrics:** `S = 2754 B`, `A = 42009 B`, `C = 550800`, `score = 184817853465` (`claimed_or_local`) (`KG = 7145 B`, `VF = 9632 B`, `SG = 25232 B`)
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `['14d5b6b5', '1770d4f4', '1b4e4930', '1faf5c68', '211cb55b', '3803b2c6', '3ea77afc', '61aa268a', '6a59bab0', '7080b0b2', '733dc9e1', '775fe7aa', 'aae8d763', 'b4382b37', 'bdb12409', 'c39279f6', 'd06f160d', 'd0c64ca1', 'd31e404c', 'dff842df']`
- **Editorial Related Ancestors:** `['3803b2c6', '9f8877ef', 'b9562a43', 'b2b61243']`

## Mechanism & Technical Delta

PR #1042 (failed at Benchmark, claimed A=42,009 B, -2,872 B vs #1032 3803b2c6): thirteen cuts on #1032: signer (-1,900 B -> 25,232 B: shared 554-word fallback schedule, single sorter copy, F-row generator, merged 144-word walk, books stored as header words plus a generator, start-up generators moved into freed words, duplicate hash-merge/guard routines), key generator (-160 B -> 7,145 B: shared row-mark body and shared left-entry load/reduce), and verifier (-812 B -> 9,632 B: early-exit quad loop, shared 192-bit add, a rewritten 214-word fold and the 264-byte tape replaced by start-up generation).

## Evidence & Caveats

- **Evidence:** PR #1042 head 1007cb8b20bd9272cf35f745bf10e670cbe836e4; bot dispatched run 50442941656 at 2026-12-19T04:23Z; claimed score 184817853465, failed at step Benchmark (benchmark_failed).
- **Caveats:** Failed CI at Benchmark (not verified on its own), but its 9,632 B verifier was promoted inside a7d949a8 (#1044) and its keygen/verifier ideas are credited in prasincs's #1043/#1046/#1053 links (K6R, K13R, V-8, F10*, CL, TL).
