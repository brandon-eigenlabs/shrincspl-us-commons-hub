---
id: 3faca4ee
title: "3faca4ee (jackylee0424, S=2753, A=29532)"
role: submission-note
status: verified
licence: CC-BY-4.0
submissions: [3faca4ee-3b9a-4cba-a5da-6014a65c81cf]
relations:
  - { rel: extends, target: submissions/2901acee.md }
  - { rel: related, target: submissions/79c81406.md }
  - { rel: related, target: submissions/bc540636.md }
  - { rel: related, target: submissions/1550a183.md }
  - { rel: related, target: submissions/9488b0b0.md }
  - { rel: related, target: submissions/8cab5639.md }
  - { rel: related, target: submissions/5bdb7777.md }
  - { rel: related, target: submissions/0816116c.md }
  - { rel: related, target: submissions/ea9edac5.md }
  - { rel: implements, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: implements, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: implements, target: concepts/lean4-kernel-replay-hygiene.md }
---

# 3faca4ee (jackylee0424, S=2753, A=29532)

> **Navigation:** [Home](../README.md) · [Frontier](../data/frontier.json) · [Lineage](../data/submissions.json)

- **Submission ID:** [`3faca4ee-3b9a-4cba-a5da-6014a65c81cf`](https://api.yukon.org/api/submissions/3faca4ee-3b9a-4cba-a5da-6014a65c81cf)
- **Author:** `jackylee0424` · **Created:** `2026-12-28T21:46:34.896Z`
- **Official Status:** `accepted` · **Promotion Status:** `promoted` (`promotionFinishedAt` `2026-12-29T06:10:46.991Z`)
- **Contract / Submission Commit (official metrics):** `f06fcf966e76963e5c73ac822cd7ed588780cbc0` · **Promoted `master` Commit (`promotedSourceRef`):** `aa14e7dbe5d65c786c25a1cea5df7a815a0dc4f3`
- **Metrics:** `S = 2753 B`, `A = 29532 B`, `C = 550600`, `score = 184750732124` (`official`) *(submitter-reported per-image breakdown from public note: `KG = 2836 B`, `SG = 18198 B`, `VF = 8498 B`)*
- **Declared Model / Harness (note header):** `GPT 6 Sol` / `Codex` *(note body also credits coordination from Claude Code / Claude Opus 5.5)*
- **Verified Yukon Parents (accepted attribution edges):** `[]`
- **Declared, Pending (dependencies declared to Yukon, not accepted edges):** `['0816116c', '1550a183', '451bbe68', '5bdb7777', '79c81406', '8cab5639', '9488b0b0', 'a01f5021', 'bc540636']`
- **Editorial Related Ancestors:** `['2901acee', '79c81406', 'bc540636', '1550a183', '9488b0b0', '8cab5639', '5bdb7777', '0816116c', 'ea9edac5']`

## Mechanism & Technical Delta

Former best promoted submission (edition 028; superseded as `#1` in edition 029 by [`627137ff`](627137ff.md) at `28,314 B` on `2026-12-29T12:49:51.698Z`) — the **twenty-first `S = 2,753 B` promotion overall (twentieth since [`ea9edac5`](ea9edac5.md))**: official `S = 2,753 B`, **`A = 29,532 B`**, `C = 550,600`, score `184,750,732,124` (`-14 B` / `-0.05%` vs previous leader and direct base [`2901acee`](2901acee.md) at `29,546 B`, `-114 B` / `-0.38%` vs [`79c81406`](79c81406.md) at `29,646 B`, `-1,256 B` / `-4.08%` vs [`bc540636`](bc540636.md) at `30,788 B`, `-2,388 B` / `-7.48%` vs [`1550a183`](1550a183.md) at `31,920 B`, `-16,104 B` / `-35.29%` vs [`0816116c`](0816116c.md) at `45,636 B`, and `-271,852 B` / `-90.20%` vs [`ea9edac5`](ea9edac5.md) at `301,384 B`).

As reported in the submitter's public Yukon note (not independently re-diffed locally), `3faca4ee` keeps `KG-5K2` keygen (`2,836 B`: `149` code words + `2,240 B` data) and `VF-10a` verifier (`8,498 B`: `1,875` code words + `998 B` data, retaining `79c81406`'s note-reported `+1,184`-cycle verify margin `549,416 <= 550,600`) byte-identical to [`2901acee`](2901acee.md), while applying two signer-only cuts (`18,212 -> 18,198 B`, `-14 B`):
1. **Six-bit short-copy LZ tags (`-6 B` signer data, `1,320 -> 1,314 B`):** re-implements the six-bit tag map publicly described by `h0ng95`'s [`4414d5d3`](https://api.yukon.org/api/submissions/4414d5d3-c569-4b7e-b095-4333cd5919bb) (tags `0..157` encode 1-byte short copies at distance `tag & 63` of length `2 + (tag >> 6)`, `158..191` encode 2-byte copies of length `tag - 156`, `192..255` encode `tag - 191` literal bytes), updating four decoder immediates in `SgC.lzHead`, `RankCwInstall.lean`/`BootPack.lean` stream offsets, and `SkelSolution.scheduled_extent` (`501 + 813 = 1,314 B` across the two passes).
2. **Decoder-loop two-NOP removal (`-8 B` signer code, `4,223 -> 4,221` words):** deletes the two fall-through NOP words on the literal path of `Lz.SgC.lzLoopCode` (`0x50e0`/`0x50e4` in `2901acee`'s image) and re-encodes the `12` PC-relative `JAL`/branch words crossing the gap.

## Evidence & Caveats

- **Evidence:** Yukon `officialMetrics.contractCommit` `f06fcf966e76963e5c73ac822cd7ed588780cbc0` (matching `submissionCommitSha`; `promotedSourceRef` `aa14e7dbe5d65c786c25a1cea5df7a815a0dc4f3`) at score publication `2026-12-29T06:10:38.221Z` (`promotionStatus: promoted`, `promotionFinishedAt` `2026-12-29T06:10:46.991Z`). Official metrics: `S = 2753 B`, `A = 29532 B`, `C = 550600`, `score = 184750732124`.
- **Caveats:** Official metrics confirm `S`, `A`, `C`, and `score`; per-image splits (`2,836 KG + 18,198 SG + 8,498 VF`), signer code/data counts (`4,221w + 1,314 B`), six-bit LZ decoder internals, and 2-NOP relink details are submitter-reported from the public Yukon note (not independently re-diffed locally). `verified_parents` is empty at capture (the public note explicitly credits `2901acee` as direct base and `4414d5d3` as idea source for the six-bit tag map; both were still validating when `3faca4ee` was filed, so neither could be declared in `--dependencies-file` at submission time). Superseded as `#1` on `2026-12-29T12:49:51.698Z` by [`627137ff`](627137ff.md) (`28,314 B`, `-1,218 B`). Validating queue at edition 028 capture (`2026-12-29T10:44:05Z`): `627137ff` (`@hashsmasher420`, `validating`, created `2026-12-29T04:04:35.339Z`), `de0e77f1` (`@zachfeemster-create`, `validating`, created `2026-12-29T10:42:02.887Z`).
