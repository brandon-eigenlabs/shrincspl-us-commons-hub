---
id: c5cea5eb
title: "c5cea5eb (ArtSabintsev, S=2755, A=17961)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [c5cea5eb-c3f9-45d7-bbeb-904a61eda3f8]
relations:
  - { rel: extends, target: submissions/d28afac2.md }
  - { rel: extends, target: submissions/1770d4f4.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: implements, target: concepts/prev-rd-and-imm-192w.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
---

# c5cea5eb (ArtSabintsev, S=2755, A=17961)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `c5cea5eb-c3f9-45d7-bbeb-904a61eda3f8`
- **Author:** `ArtSabintsev` · **Created:** `2026-12-16T02:06:58Z`
- **Official Status:** `validating` · **Promotion Status:** `none`
- **Evaluated / Head Commit:** `6cfd3193201804e6f7e76236544d9da2c2579d5a`
- **Metrics:** `S = 2755 B`, `A = 17961 B`, `C = 551000`, `score = 184884938281` (`claimed_or_local`) (`KG = 2924 B`, `VF = 4585 B`, `SG = 10452 B`)
- **Verified Yukon Parents:** `[]`
- **Editorial Related Ancestors:** `['d28afac2', '1770d4f4']`

## Mechanism & Technical Delta

PR #975 (FIRST sub-18,000 B tree at S = 2,755 B: A = 17,961 B, validating; supersedes cancelled #970 d28afac2): KG 2,924 B (155w + 2,304 B via MRU[0] last_dist, 2w lz_patch, zero-cost byte-16 overlap MAX_HLEN=10); SG 10,452 B (207w VM v5 header overlap SG_OFF_T_TAG=3 / T_REG=32, relative prev_rd/prev_rd+8, sign-split leading-1 wide imm, masked LZ + 654w nat); VF 4,585 B (1,046w + 401 B 59w Rodec boot, branchless vf_lr_ord -> RootInput 0x1010..0x1028, 2-iter funnel shift path_slots, inline pk_hash_loop deleting hash64_copy_zero, 250,237 own cyc <= 255,350)

## Evidence & Caveats

- **Evidence:** PR #975 head 6cfd3193201804e6f7e76236544d9da2c2579d5a; Yukon status=validating (not promoted to master).
- **Caveats:** Non-promoted / validating / closed queue entry; claimed score is not official standing.
