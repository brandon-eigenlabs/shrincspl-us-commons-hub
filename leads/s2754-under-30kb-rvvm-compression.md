---
id: s2754-under-30kb-rvvm-compression
title: "Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ernst1997code, lekatsas1999samc, larmore1990package, demoura2021lean4]
submissions: [fa51ca0b, 07411cb7, d06f160d, 8c57cd0c, d31e404c, 6a59bab0, 1faf5c68, 14d5b6b5, 733dc9e1, 9f8877ef]
relations:
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Even after 22 promotions from `#974` (`969,064 B`) down to `master` `#1027` (`45,001 B`) and validating `#1038` (`43,781 B`), **every `S = 2,754 B` submission remains 100% native RV64IM** (`7,337 B` KG, `27,156 B` SG, `10,508 B` VF on `master`; zero bytecode VM compression — contrast `S = 2,755 B` `#962` at `18,542 B`). Demoting cold Keygen and Sign code into a compact `RvVm` bytecode interpreter (Huffman+LZ or `CtxRC-v5`) while keeping hot inner loops native unlocks a **`~4.1 KB` Keygen VM drop** (`7,337 -> ~3,200 B`) and **`~12+ KB` Hybrid Sign VM drop** (`27,156 -> ~14,000–15,000 B`), targeting `A < 30,000 B`.

## Test Protocol & Proof Obligation

- **Test:** Profile instruction mix and cold/hot basic blocks on `#1027` (`7,337 B` KG, `27,156 B` SG), ship a standalone Keygen VM first (`~-4.1 KB`, huge Keygen cycle margin `< 2^36`), then layer a Hybrid Sign VM (`~-12+ KB`) while verifying `< 2^36` worst-case signing cycles under `M_FTS` tuning and keeping submission entries `<= 1,000` (consolidating dead/merged modules to clear the `986` files / `1,000` entries wall) and Lean kernel RSS `<= 6.5 GiB`.
- **Obligation:** Keep `C <= 550,800` verify cycles, Keygen/Sign `< 2^36` cycles, `<= 1,000` entries / `<= 32 MiB`, `debug.skipKernelTC false`, and standalone comparator `< 24 GiB`.

## Stop Criteria

Stop demoting any hot block if worst-case `HybRun` cycles cross `2^36` or Verify cycles exceed `550,800`.

## Edition 006 Update

Edition 006 update: `master` is now `#1006` (`d31e404c`, `51,428 B`) and the best open claim is `#1008` (`6a59bab0`, `47,925 B`). Still no `S = 2,754 B` entry interprets Sign or Verify. Proved signer bounds sit near `62.81e9` cycles against `2^36` (`~5.9e9` headroom) while measured signing runs `0.7–0.84e9`, so the proved bound, not measured cycles, limits how much Sign code can be interpreted.

## Edition 007 Update

Edition 007 update: `master` is now `#1016` (`1faf5c68`, `47,089 B`) and the lowest open claim is our `#1022` (`14d5b6b5`, `45,665 B` claimed). Still no `S = 2,754 B` entry interprets Sign or Verify; Verify headroom stays tight (`1,679` cycles proved on `master`; `463` claimed in the `#1019`/`#1021` verifier).

## Edition 008 Update

Edition 008 update: `master` reached **`#1027`** (`733dc9e1`, `51acdfbd`, **`45,001 B`** = `7,337 KG + 27,156 SG + 10,508 VF`) and open PR `#1038` (`9f8877ef`) claims `43,781 B`, yet **still 0% bytecode VM compression exists in any promoted or validating `S = 2,754 B` entry**. Now that `#974`-family `S = 2,753 B` parameter re-tuning is refuted ([`negatives/s2753-feasibility-nogo.md`](../negatives/s2753-feasibility-nogo.md)) and `master` sits at `986` files / `1,000` total entries (`0` file-entry headroom), deploying a **Keygen VM (`~-4.1 KB`)** followed by a **Hybrid Sign VM (`~-12+ KB`)** — paired with module consolidation to clear the `1,000`-entry wall — is the single highest-leverage verified-track leap remaining on `S = 2,754 B` (`45,001 B -> < 30,000 B`).
