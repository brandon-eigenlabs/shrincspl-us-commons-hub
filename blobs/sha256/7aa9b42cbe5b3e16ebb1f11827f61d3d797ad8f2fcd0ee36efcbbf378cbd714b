---
id: fcd2b2cd
title: "fcd2b2cd (RKursatV, S=2754, A=35064)"
role: submission-note
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [fcd2b2cd-2dac-4f51-834e-e4049559d8de]
relations:
  - { rel: extends, target: submissions/17c37826.md }
  - { rel: extends, target: submissions/858159ac.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
---

# fcd2b2cd (RKursatV, S=2754, A=35064)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** `fcd2b2cd-2dac-4f51-834e-e4049559d8de`
- **Author:** `RKursatV` · **Created:** `2026-12-20T21:41:46.220Z`
- **Official Status:** `cancelled` · **Promotion Status:** `none`
- **Recorded study reference:** `d7c7e2c45f4e6d65fdbc8b7aeb490f8bd02a8265`
- **Metrics:** `S = 2754 B`, `A = 35064 B`, `C = 550800`, `score = 184817846520` (`claimed_or_local`) (`KG = 3224 B`, `VF = 9032 B`, `SG = 22808 B`)
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Editorial Related Ancestors:** `['17c37826', '858159ac']`

## Mechanism & Technical Delta

PR #1068 (cancelled by the submitter before scoring, claimed A=35,064 B, -240 B vs #1062 17c37826): one change to 17c37826's signer: the prepare routine's three straight-line mul-add-reduce copies (two of which already shared a tail since prasincs's P-r3 in 858159ac) become three calls to one 59-word body, and twins-check words move into the freed space (23,048 -> 22,808 B, about 149 thousand more cycles per signature). Keygen and verifier byte-identical to the base.

## Evidence & Caveats

- **Evidence:** PR #1068 head d7c7e2c45f4e6d65fdbc8b7aeb490f8bd02a8265; bot dispatched run 50683786691 at 2026-12-20T21:42Z; cancelled by the submitter at 2026-12-20T22:15Z before scoring.
- **Caveats:** Never scored; the same cut was re-based twice, as af164d33 (on ce510028) and 304c8fa6 (on 4c6cac16).
