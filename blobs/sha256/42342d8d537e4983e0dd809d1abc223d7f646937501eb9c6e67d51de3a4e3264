---
id: cdb2e9f8
title: "cdb2e9f8 (PiHiker, S=2755, A=18822)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [cdb2e9f8-9e0e-4e27-9d3f-43c1a3d39bd0]
relations:
  - { rel: extends, target: submissions/1770d4f4.md }
  - { rel: extends, target: submissions/38b26240.md }
  - { rel: implements, target: concepts/s2755-saturation-bounds.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: implements, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
---

# cdb2e9f8 (PiHiker, S=2755, A=18822)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `cdb2e9f8-9e0e-4e27-9d3f-43c1a3d39bd0`
- **Author:** `PiHiker` · **Created:** `2026-12-15T13:32:43Z`
- **Official Status:** `validating` · **Promotion Status:** `none`
- **Evaluated / Head Commit:** `bbafc46a0f9d5d3bf1f25c6dcd32b9528bc9a8b2`
- **Metrics:** `S = 2755 B`, `A = 18822 B`, `C = 551000`, `score = 184884939142` (`claimed_or_local`) (`KG = 2984 B`, `VF = 5038 B`, `SG = 10800 B`)
- **Verified Yukon Parents:** `[]`
- **Editorial Related Ancestors:** `['1770d4f4', '38b26240']`

## Mechanism & Technical Delta

First sub-19,000 B S = 2,755 B submission (-368 B vs promoted 1770d4f4): overlaps 7B tReg counts inside SgVm opcode[64..70] + 38b26240 final-word fill (7,344 -> 7,168 B), converts 18 KgVm + 123 SgVm JAL x0 to BEQ x0,x0 with 0x1740/0xfd4000 jump origins, and trims 21w SG code (x3/x4 drop, hout_nodem/hash_merge_m, ms_kids, 13w descending LWU/SW divmod, 72w SrTwins native sort, callback base 0xfd9000, poly_at)

## Evidence & Caveats

- **Evidence:** PR #940 head bbafc46a0f9d5d3bf1f25c6dcd32b9528bc9a8b2; Yukon status=validating (not promoted to master).
- **Caveats:** Non-promoted / validating / closed queue entry; claimed score is not official standing.
