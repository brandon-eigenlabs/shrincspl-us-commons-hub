---
id: 00-contract-and-thresholds
title: "Benchmark Contract, Resource Thresholds, and Exact Margin Sheet"
role: overview
status: verified
licence: CC-BY-4.0
cites: [bernstein2019sphincsplus, nist2024fips205, ren2026bgscc, demoura2021lean4]
submissions: [aec5ec43, 51500e80, cdb2e9f8, 7725f64b, c5cea5eb, 1b4e4930]
relations:
  - { rel: bounds, target: concepts/s2755-saturation-bounds.md }
  - { rel: bounds, target: concepts/signer-cycle-budget-mfts.md }
---

# Benchmark Contract, Resource Thresholds, and Exact Margin Sheet (`eigenlabs/shrincspl-us/full`)

> **Navigation:** [Home](../README.md) · [Frontier Chronicle](01-frontier-chronicle.md) · [Frontier JSON](../data/frontier.json) · [Evidence (`COMMONS.md`)](../COMMONS.md)

The `eigenlabs/shrincspl-us/full` track ([`Layr-Labs/shrincs.golf`](https://github.com/Layr-Labs/shrincs.golf), evaluator commit `aec5ec43557c109d33a6c0b9b9dcc8d8e6018fc7`) certifies stateless RV64IM hash-based signature schemes (`keygen`, `sign`, `verify`) in Lean `v4.33.1`.

## 1. Exact Scoring & Formal Contract Ceilings

- **Score formula (lower wins):** `(S << 26) | A`, where `S` = signature bytes (`<= 16 KiB`) and `A = len(keygen) + len(sign) + len(verify)` bytes (`4 * words + data`, duplicated data counted per image).
- **ROM Security (`SECURITY_BITS`):** `Pr[Adv wins] <= Q / 2^127` over `LIFETIME = 2^40` queries; **Completeness:** `>= 1 - 2^(-128)`.
- **Compression Exponential Moments (`lambda = 16`):** Keygen `E[2^(16*N_kg/395,263)] <= 2^16`; Sign `E[2^(16*N_sg/3,744,996)] <= 2^16`.
- **Universal Verification Caps (`C <= 200 * S`):**
  - At `S = 2,755 B`: `C <= 551,000` cycles, `5024 * N_verify <= 4121 * 2755` -> `N_verify <= 2,259` compressions (`293,670` hash cyc, leaving `257,330` non-hash cyc; `#975` proves `250,237` own cyc = `+5,112` headroom).
  - At `S = 2,754 B`: `C <= 550,800` cycles, `N_verify <= 2,259` compressions; `#974` (`1b4e4930`, accepted) proves `544,857` total verify cycles (`+5,943` verify headroom), `265,671,779` keygen cycles (`+68.45 B` headroom), and `62,799,649,980` sign cycles (`+5.92 B` headroom).
- **Universal Termination (`CYCLE_LIMIT`):** `< 2^36 = 68,719,476,736` cycles/steps on every oracle and input.
- **CI Replay Sandbox:** `24 GiB` RAM, `2` CPUs, `10h`, `<= 1,000` entries under `submission/`, `lean4export` + `comparator`.

## 2. Architecture Concept Map

```mermaid
flowchart LR
  S2755["S=2,755 vs S=2,754 (Accepted #974)"] --> BGS["BGS-CC DAG & SmallCw"]
  S2755 --> BIND["Bind2Codec (0.0063b slack)"]
  S2755 --> FOLD["3-Tier Coset-NTT Fold (#974)"]
  FOLD --> SYNTH["Boot Synthesizer + De-NOP (-572,944 B Lead)"]
  MFT["Signer <2^36 & M_FTS"] --> HYB["Harvard KgVm + Hybrid SgVm"]
  HYB --> LZ["Sign VM v5 & Rodec 4.58 KB (#975)"]
  HYB --> RC["CtxRC-v5 Range Coder (>2,400 uops)"]
  RV["RV64IM Superopt (#975 17,961 B)"] --> HYB
```
