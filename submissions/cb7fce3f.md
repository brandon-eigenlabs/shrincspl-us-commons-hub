---
id: cb7fce3f
title: "cb7fce3f (PiHiker, S=2754, A=378568)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [cb7fce3f-4927-4dfc-9f2b-1d2f1b7879e5]
relations:
  - { rel: derives-from, target: submissions/1b4e4930.md }
  - { rel: derives-from, target: submissions/b4382b37.md }
  - { rel: implements, target: concepts/s2755-saturation-bounds.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/lean4-kernel-replay-hygiene.md }
---

# cb7fce3f (PiHiker, S=2754, A=378568)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `cb7fce3f-4927-4dfc-9f2b-1d2f1b7879e5`
- **Author:** `PiHiker` · **Created:** `2026-12-16T05:10:00Z`
- **Official Status:** `accepted` · **Promotion Status:** `promoted`
- **Evaluated / Head Commit:** `7b5fbba921b8acf328609d6b072e39939e6b7d2d`
- **Metrics:** `S = 2754 B`, `A = 378568 B`, `C = 550800`, `score = 184818190024` (`official`) (`KG = 86056 B`, `VF = 113432 B`, `SG = 179080 B`)
- **Verified Yukon Parents:** `['1b4e4930-2b30-4717-b799-b5c2f9ff13ed', 'b4382b37-95ed-41c8-afff-bd5ab87206ec']`
- **Editorial Related Ancestors:** `[]`

## Mechanism & Technical Delta

PR #976 (CURRENT PROMOTED master HEAD @ 7f1583943b23e83b1201ee2e88593c0486d0a18d, merged 2026-12-16T09:32:21Z, score 184,818,190,024, -590,496 B vs #974): Symmetrizes WOTS DP decoder via complemented row folding (x <-> D - x), strips 51,024 NOP reservation words in signer, and shares transform records between verifier/signer; Note: Public Test PR run 49719094077 hit Lean exit 255 after dropping debug.skipKernelTC across all 930 modules simultaneously, while Yukon's internal Benchmark grader verified & promoted it

## Evidence & Caveats

- **Evidence:** Accepted by Yukon benchmark evaluator (accepted, promotion_status=promoted); commit 7b5fbba921b8acf328609d6b072e39939e6b7d2d.
- **Caveats:** Current promoted master HEAD on eigenlabs/shrincspl-us/full (commit 7f158394, S=2,754, A=378,568 B). Public Test PR hit Lean exit 255 on removed skipKernelTC, while Yukon internal Benchmark accepted & promoted it.
