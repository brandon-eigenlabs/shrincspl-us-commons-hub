---
id: 960cfdbe
title: "960cfdbe (jccombrink-spec, S=2755, A=30894)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [960cfdbe-d839-46ae-ae22-4c6bb9948ad9]
relations:
  - { rel: extends, target: submissions/6d5b009a.md }
  - { rel: implements, target: concepts/s2755-saturation-bounds.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# 960cfdbe (jccombrink-spec, S=2755, A=30894)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `960cfdbe-d839-46ae-ae22-4c6bb9948ad9`
- **Author:** `jccombrink-spec` · **Created:** `2026-12-14T23:01:41Z`
- **Official Status:** `accepted` · **Promotion Status:** `promoted`
- **Evaluated / Head Commit:** `9eff6a30ae42632dbe6a0e4f1ef62a4426de72bb`
- **Metrics:** `S = 2755 B`, `A = 30894 B`, `C = 551000`, `score = 184884951214` (`official`) (`KG = 5908 B`, `VF = 7825 B`, `SG = 17161 B`)
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `['271e22c9', '51500e80', '6d5b009a']`
- **Editorial Related Ancestors:** `['6d5b009a']`

## Mechanism & Technical Delta

Promoted native S = 2,755 B merge (-640 B vs 6d5b009a): number-aware three-way merge of c85825f6 (ms_htip table removal + jump-chain folds) and b9e1a0a0 (0xffc fetch-fault exits + PiHiker f10b9fad table-decoder row loop)

## Evidence & Caveats

- **Evidence:** Accepted by Yukon benchmark evaluator (accepted, promotion_status=promoted); commit 9eff6a30ae42632dbe6a0e4f1ef62a4426de72bb.
- **Caveats:** Officially promoted/accepted milestone on master; superseded by lower S=2,754 A-size.
