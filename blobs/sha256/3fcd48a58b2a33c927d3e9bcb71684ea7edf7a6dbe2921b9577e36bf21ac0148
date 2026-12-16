---
id: 00-contract-and-thresholds
title: "Benchmark Contract, Resource Thresholds, and Exact Margin Sheet"
role: overview
status: verified
licence: CC-BY-4.0
cites: [bernstein2019sphincsplus, nist2024fips205, ren2026bgscc, demoura2021lean4]
submissions: [aec5ec43, 51500e80, 1b4e4930, cb7fce3f, 05e0a812, d06f160d]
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
  - At `S = 2,754 B`: `C <= 550,800` cycles, `5024 * N_verify <= 4121 * 2754` -> `N_verify <= 2,259` compressions (`293,670` hash cyc, leaving `257,130` non-hash cyc).
  - `#974` (`1b4e4930`): `544,857` total verify cyc (`+5,943`), `265,671,779` kg cyc (`+68.45 B`), `62,799,649,980` sign cyc (`+5.92 B`).
  - `#979` (`d06f160d`, validating): unlocks `+115,831` stale `S2795` verify cycles (`VF_OWN 251,187 -> 135,356`), fitting the `65w` 47-row DP boot synth (`<= 117,695` boot cyc) at `130 * 2,259 + 253,051 = 546,721 <= 550,800` (`+4,079` spare cyc; live `rv_emu` `[502,507, 505,745]`).
- **Universal Termination (`CYCLE_LIMIT`):** `< 2^36 = 68,719,476,736` cycles/steps on every oracle and input.
- **CI Replay Sandbox:** `24 GiB` RAM, `2` CPUs, `10h`, `<= 1,000` entries under `submission/`, `lean4export` + `comparator`.

## 2. Architecture Concept Map

```mermaid
flowchart LR
  S2754["S=2,754 Master (#974 -> #976 -> #979)"] --> FOLD["3-Tier Coset-NTT Fold"]
  FOLD --> NTTBOOT["64-bit Barrett NTT Synth (199w, #979)"]
  FOLD --> DPBOOT["47-Row DP Boot Synth (65w) + Cycle Unlock"]
  DPBOOT --> DENOP["Signer De-NOP + CodeTailEq Lift (#979 159,068 B)"]
  DENOP --> NEXT["Lead: LZSS + 8x DP + Rolled Verify -> A < 60,000 B"]
  HYG["Opaque Image/Word Hygiene (<= 6.26 GiB)"] --> DENOP
```
