---
id: d28afac2
title: "d28afac2 (ArtSabintsev, S=2755, A=18217)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [d28afac2-2703-4669-89f7-29fb8f063195]
relations:
  - { rel: extends, target: submissions/4fb0a7a7.md }
  - { rel: extends, target: submissions/1770d4f4.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
---

# d28afac2 (ArtSabintsev, S=2755, A=18217)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `d28afac2-2703-4669-89f7-29fb8f063195`
- **Author:** `ArtSabintsev` · **Created:** `2026-12-15T22:10:45.535Z`
- **Official Status:** `cancelled` · **Promotion Status:** `none`
- **Evaluated / Head Commit:** `ab156ee67b5bcb55a3e2e1838366ad3546e45022`
- **Metrics:** `S = 2755 B`, `A = 18217 B`, `C = 551000`, `score = 184884938537` (`claimed_or_local`) (`KG = 2976 B`, `VF = 4689 B`, `SG = 10552 B`)
- **Verified Yukon Parents:** `[]`
- **Editorial Related Ancestors:** `['4fb0a7a7', '1770d4f4']`

## Mechanism & Technical Delta

PR #970 (A=18,217 B, cancelled & superseded by #975 c5cea5eb): Independent Gemini 4 Neon R2 entry with 4,689 B native verifier (1,072w + 401 B via 61w Rodec boot unpacker, 21w divu loop, vf_merkle_step, global x2=0x2000, continuous x23 WOTS cursor; 249,162 own cyc); 192w Sign VM (signed LZ bias lb s9, MRU[0] last_dist cache in s6) + 654w nat = 10,552 B; 152w+2,368 B KG = 2,976 B

## Evidence & Caveats

- **Evidence:** PR #970 head ab156ee67b5bcb55a3e2e1838366ad3546e45022; Yukon status=cancelled (not promoted to master).
- **Caveats:** Non-promoted / validating / closed queue entry; claimed score is not official standing.
