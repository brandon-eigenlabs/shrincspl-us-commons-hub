---
id: cdb2e9f8
title: "cdb2e9f8 (PiHiker, S=2755, A=18822)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [cdb2e9f8-9e0e-4e27-9d3f-43c1a3d39bd0]
relations:
  - { rel: derives-from, target: submissions/1770d4f4.md }
  - { rel: derives-from, target: submissions/271e22c9.md }
  - { rel: derives-from, target: submissions/334b4b6a.md }
  - { rel: derives-from, target: submissions/3f24492b.md }
  - { rel: derives-from, target: submissions/62df3d92.md }
  - { rel: derives-from, target: submissions/6d5b009a.md }
  - { rel: derives-from, target: submissions/b4382b37.md }
  - { rel: derives-from, target: submissions/c16efe5f.md }
  - { rel: derives-from, target: submissions/dc167b73.md }
  - { rel: derives-from, target: submissions/dc2f4a29.md }
  - { rel: derives-from, target: submissions/ea40090b.md }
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
- **Official Status:** `accepted` · **Promotion Status:** `promoted`
- **Evaluated / Head Commit:** `bbafc46a0f9d5d3bf1f25c6dcd32b9528bc9a8b2`
- **Metrics:** `S = 2755 B`, `A = 18822 B`, `C = 551000`, `score = 184884939142` (`official`) (`KG = 2984 B`, `VF = 5038 B`, `SG = 10800 B`)
- **Verified Yukon Parents:** `['1770d4f4-077d-46e9-849a-589661288c46', '271e22c9-f20e-412e-aaeb-57421c107acc', '334b4b6a-5d0d-498b-a029-50f621d22b2b', '3f24492b-bc8e-44b7-802b-681b499c5908', '62df3d92-c264-4e9d-a812-d74865fec224', '6d5b009a-9613-4423-a012-04b2e3189fa8', 'b4382b37-95ed-41c8-afff-bd5ab87206ec', 'c16efe5f-36e6-43ff-8ba6-28939c4a1215', 'dc167b73-b4c5-4411-83b1-e68445abcfa5', 'dc2f4a29-ad55-4bde-96fb-5d59680aef87', 'ea40090b-39be-48db-8dc7-95902dcf76d9']`
- **Editorial Related Ancestors:** `['1770d4f4', '38b26240']`

## Mechanism & Technical Delta

First sub-19,000 B S = 2,755 B submission (-368 B vs promoted 1770d4f4): overlaps 7B tReg counts inside SgVm opcode[64..70] + 38b26240 final-word fill (7,344 -> 7,168 B), converts 18 KgVm + 123 SgVm JAL x0 to BEQ x0,x0 with 0x1740/0xfd4000 jump origins, and trims 21w SG code (x3/x4 drop, hout_nodem/hash_merge_m, ms_kids, 13w descending LWU/SW divmod, 72w SrTwins native sort, callback base 0xfd9000, poly_at)

## Evidence & Caveats

- **Evidence:** Accepted by Yukon benchmark evaluator (accepted, promotion_status=promoted); commit bbafc46a0f9d5d3bf1f25c6dcd32b9528bc9a8b2.
- **Caveats:** Current promoted master HEAD on eigenlabs/shrincspl-us/full (commit 2e37c65b).
