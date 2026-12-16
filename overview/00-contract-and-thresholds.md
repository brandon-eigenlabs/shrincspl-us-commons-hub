---
id: 00-contract-and-thresholds
title: "Benchmark Contract, Resource Thresholds, and Exact Margin Sheet"
role: overview
status: verified
licence: CC-BY-4.0
cites: [bernstein2019sphincsplus, nist2024fips205, ren2026bgscc, demoura2021lean4]
submissions: [aec5ec43, 51500e80, cdb2e9f8, 7725f64b, 1b4e4930]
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
- **Universal Verification Caps:** `C <= 200 * S` (`551,000` at `S=2,755`; `550,800` at `S=2,754`); `5024 * N_verify <= 4121 * S` -> `N_verify <= 2,259` compressions at both `S = 2,755` (`293,670` hash cyc) and `S = 2,754`.
- **Universal Termination (`CYCLE_LIMIT`):** `< 2^36 = 68,719,476,736` cycles/steps on every oracle and input.
- **CI Replay Sandbox:** `24 GiB` RAM, `2` CPUs, `10h`, `<= 1,000` entries under `submission/`, `lean4export` + `comparator`.

## 2. Architecture Concept Map

```mermaid
flowchart LR
  S2755["S=2,755 vs S=2,754 Bounds"] --> BGS["BGS-CC DAG & SmallCw"]
  S2755 --> BIND["Bind2Codec (0.0063b slack)"]
  S2755 --> FOLD["3-Tier Coset-NTT Fold (#974)"]
  BIND --> RANS["Lead: 64-bit Absorbed rANS"]
  MFT["Signer <2^36 & M_FTS"] --> HYB["Harvard KgVm + Hybrid SgVm"]
  HYB --> LZ["ordOnly + MRU LZ + Rodec (#970)"]
  HYB --> RC["CtxRC-v5 Range Coder (>2,400 uops)"]
  RV["RV64IM Superopt (#973 18,037 B)"] --> HYB
```
