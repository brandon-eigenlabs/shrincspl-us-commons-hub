---
id: 01-frontier-chronicle
title: "Chronicle of the S and A Pareto Frontier (S=2,754 Master #976 378,568 B & PR #979 159,068 B)"
role: overview
status: verified
licence: CC-BY-4.0
cites: [huelsing2022sphincsplusc, qin2025cedrus, ren2026bgscc]
submissions: [aec5ec43, 51500e80, 271e22c9, cdb2e9f8, 8c57cd0c, 7725f64b, 1b4e4930, cb7fce3f, 05e0a812, d06f160d]
relations:
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
---

# Chronicle of the `S` and `A` Pareto Frontier

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](00-contract-and-thresholds.md) · [Lineage JSON](../data/submissions.json)

Across `931` Yukon submissions (`307` accepted, `249` promoted through PR `#976`), the `eigenlabs/shrincspl-us/full` frontier has completed a full regime transition to **`S = 2,754 B`**:

1. **Signature Compression Wave (`5,776 B -> 2,755 B`, Dec 3-14, 2026):** Progressed through FORS rebalancing, checksumless WOTS+C, `PoW H_msg`, WCT5, BGS-CC DAG, matched sparse trees, and saturated at `S = 2,755 B` (`51500e80`).
2. **End of the `S = 2,755 B` Program Race (`44,508 B -> 17,961 B`):** `cdb2e9f8` (`18,822 B`) -> `#962` (`8c57cd0c`, `18,542 B`, promoted `e8a9b9f2` at `04:24:05Z`) -> `#973` (`7725f64b`, `18,037 B`, `accepted/superseded`) -> `#975` (`c5cea5eb`, `17,961 B`, `verified=true` but closed/rejected `no improvement` once `S = 2,754 B` landed).
3. **`S = 2,754 B` Promotions to `master`:**
   - **PR `#974` (`1b4e4930`, `@matejbester`, `07:14:38Z`, `1070f52b`):** `S = 2,754 B, A = 969,064 B` (`120,840 + 576,376 + 271,848`), score `184,818,780,520`.
   - **PR `#976` (`cb7fce3f`, `@PiHiker`, `09:32:21Z`, `7f158394`, CURRENT `master` HEAD):** `S = 2,754 B, A = 378,568 B` (`86,056 + 179,080 + 113,432`), score `184,818,190,024` (`-590,496 B` via WOTS DP half-row reflection `x <-> D - x`, 51k NOP trim, shared transforms; internal Benchmark promoted it despite `Test PR` `exit 255` from dropping `skipKernelTC`).
4. **Active `S = 2,754 B` Queue — Headlined by Our PR `#979` (`159,068 B`):**
   - `#977` (`9c930c20`, `708,964 B`, `failed` at `06:35:59Z`); `#978` (`05e0a812`, `@prasincs`, `304,488 B`, `validating` w/ `136w` KG `NttGen`).
   - **PR `#979` (`d06f160d`, `@hashsmasher420`, opened `09:42:46Z`, `validating`, standalone `comparator` PASSED):** **`S = 2,754 B, A = 159,068 B`** (`12,360 KG + 66,996 SG + 79,712 VF`), score **`184,817,970,524`** (**`-83.59%`** vs `#974`, **`-57.98%`** vs master `#976`, **`-47.76%`** vs `#978`), via `199w` Barrett coset-NTT synth (`S54BootNtt`), `CodeTailEq` lifting (`S54BootLift`), `+115,831` verify cycle unlock + `65w` DP synth (`S54BootDp`), `Blocks.tail/gap` `De-NOP`, and `<= 6.26 GiB` opaque-module kernel hygiene.
