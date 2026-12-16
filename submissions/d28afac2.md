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
- **Official Status:** `validating` · **Promotion Status:** `none`
- **Evaluated / Head Commit:** `ab156ee67b5bcb55a3e2e1838366ad3546e45022`
- **Metrics:** `S = 2755 B`, `A = 18217 B`, `C = 551000`, `score = 184884938537` (`claimed_or_local`) (`KG = 2976 B`, `VF = 4689 B`, `SG = 10552 B`)
- **Verified Yukon Parents:** `[]`
- **Editorial Related Ancestors:** `['4fb0a7a7', '1770d4f4']`

## Mechanism & Technical Delta

PR #970 (A=18,217 B): Independent Gemini 4 Neon / Antigravity R2 entry with breakthrough 4,689 B native verifier (1,072w + 401 B via 61w Rodec boot unpacker, 21w divu loop removing reciprocal table, shared vf_merkle_step/hash64_copy_zero, global x2=0x2000, continuous x23 WOTS cursor; 249,162 own cyc <= 255,350); 192w Sign VM (signed LZ bias lb s9, MRU[0] last_dist cache in s6, JAL before BR_TAKEN, 3 load-ALU fallthroughs) + 654w nat (hash_args, h48 sort -32 B) = 10,552 B; 152w+2,368 B KG (2,976 B)

## Evidence & Caveats

- **Evidence:** PR #970 head ab156ee67b5bcb55a3e2e1838366ad3546e45022; Yukon status=validating (not promoted to master).
- **Caveats:** Non-promoted / validating / closed queue entry; claimed score is not official standing.
