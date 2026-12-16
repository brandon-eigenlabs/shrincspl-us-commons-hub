---
id: 01-frontier-chronicle
title: "Chronicle of the S and A Pareto Frontier (S=2,754 Accepted #974 & Sub-18K #975)"
role: overview
status: verified
licence: CC-BY-4.0
cites: [huelsing2022sphincsplusc, qin2025cedrus, ren2026bgscc]
submissions: [aec5ec43, 51500e80, 271e22c9, 1770d4f4, 38b26240, cdb2e9f8, 8c57cd0c, 4812213d, 7725f64b, c5cea5eb, 1b4e4930]
relations:
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
---

# Chronicle of the `S` and `A` Pareto Frontier

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](00-contract-and-thresholds.md) · [Lineage JSON](../data/submissions.json)

Across `927` Yukon submissions (`304` accepted, `246` promoted onto `master` `2e37c65b` through PR `#940`), Edition 003 marks a historic shift in official standings:

1. **Signature Compression Wave (`5,776 B -> 2,755 B`, Dec 3-14, 2026):** FORS rebalancing (`5,712 B`), checksumless WOTS+C (`4,874 B`), `PoW H_msg` (`4,244 B`), WCT5 (`3,599 -> 3,312 B`), BGS-CC DAG (`2,998 -> 2,846 B`), matched sparse trees (`2,762 -> 2,759 B`), Hybrid-VM (`2,758 -> 2,756 B`), and `S = 2,755 B` (`51500e80` / `271e22c9`).
2. **RV64IM Sub-18K Superoptimization Race at `S = 2,755` (`44,508 B -> 17,961 B`):**
   - **Promoted `master` HEAD (`2e37c65b`):** `cdb2e9f8` (`#940`, `A = 18,822 B`, `184,884,939,142`).
   - **Accepted & queued:** `#962` (`8c57cd0c`, `@rayonx`, `A = 18,542 B`, `verified=true`, `184,884,938,862`).
   - **Validating queue:** `#968` (`4812213d`, `18,352 B`) -> `#973` (`7725f64b`, `18,037 B` grafting `#968` KG+SG onto `#970` VF) -> **`#975`** (`c5cea5eb`, `@ArtSabintsev`, **`A = 17,961 B`**, **first sub-`18,000 B` bundle**: `2,924 KG + 10,452 SG + 4,585 VF`, score `184,884,938,281`, superseding `#970`).
3. **`S = 2,754 B` Officially Verified & Accepted (`#974`, `promotionStatus = queued`):**
   - **`1b4e4930`** (`@matejbester`, `S = 2,754 B`, `A = 969,064 B`, `C = 550,800`, official score **`184,818,780,520`**): both GitHub Actions runs (`Test PR` `49677320747` @ `04:06:29Z` and official `Benchmark` `49677317983` @ `04:11:54Z`) passed `verified = true`! Proves `544,857` verify cycles (`+5,943` headroom), `+68.45 B` keygen & `+5.92 B` sign cycle headroom via `91`-bit secret prime-step salt (`p = 2^91 - 45`), 3-tier coset-NTT fold (`135*2^121-2^21+1`), and clipped weights (`lambda = 0.65`, `T = 111,237`).
   - **Active Follow-on Compression Lead ([`leads/s2754-prime-salt-3tier-fold.md`](../leads/s2754-prime-salt-3tier-fold.md)):** 64-bit Barrett coset-NTT KG boot (`199w`, `120,840 -> 12,360 B`) + 47-row palindromic DP Sign boot (`309w`) + `Blocks.tail` De-NOP compaction (`576,376 -> 111,912 B`) compresses `S = 2,754 B` total program bytes **`969,064 -> 396,120 B` (`-572,944 B`)**.
