---
id: 01-frontier-chronicle
title: "Chronicle of the S and A Pareto Frontier (5,776 B -> S = 2,755, A = 19,062 B master / 18,542 B validating)"
role: overview
status: verified
licence: CC-BY-4.0
cites: [huelsing2022sphincsplusc, qin2025cedrus, ren2026bgscc]
submissions: [aec5ec43, 51500e80, 271e22c9, 6d5b009a, d333153e, 1770d4f4, 38b26240, 3538cd2c, 8c57cd0c, b8ec7f0c]
relations:
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
---

# Chronicle of the `S` and `A` Pareto Frontier

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](00-contract-and-thresholds.md) · [Lineage JSON](../data/submissions.json)

Across `919` Yukon submissions (`245` promoted milestones through PR `#937`), the track moved through two major optimization waves:

1. **Cryptographic Signature Compression (`5,776 B -> 2,755 B`, Dec 3-14, 2026):** Progressed through FORS rebalancing (`5,712 B`), checksumless WOTS+C (`4,874 B`), `PoW H_msg` (`4,244 B`), WCT5/4-layer hypertrees (`3,599 -> 3,312 B`), BGS-CC guarded DAG (`2,998 -> 2,846 B`), matched sparse trees & zero wire counters (`2,762 -> 2,759 B`), B-FRAC/Hybrid VM (`2,758 -> 2,757 -> 2,756 B`), and saturated at **`S = 2,755 B`** (`51500e80`, accepted via `271e22c9`).
2. **RV64IM Hybrid-VM & Superoptimization Race at `S = 2,755` (`44,508 B -> 19,062 B` master / `18,542 B` validating):**
   - `271e22c9` (`39,684 B`, 4-way `UnsentTab60` CI memory fix) -> `6d5b009a` (`31,534 B`, `DataBoot`) -> `960cfdbe` (`30,894 B`).
   - `d333153e` (`22,684 B`, first promoted Hybrid-VM `S=2,755`).
   - `1770d4f4` (`19,190 B`, `#932` `CodeWMeanThy.last_le` panic fix + joint DP) -> **`38b26240`** (`#937`, **`19,062 B`**, **current promoted `master` HEAD `586d3816`**).
   - Validating queue through `#967`: `#940` (`18,822 B`) -> `#959` (`3538cd2c`, `18,558 B` lowering `M_FTS -> 37,748,736` to move `seed_d_loop` + `bgs_climb` into VM) -> **`#962`** (`8c57cd0c`, **`18,542 B` open validating leader** stacking `#952` `2,956 B` `KgVm`), alongside `#967` (`b8ec7f0c`, `18,726 B` native golf line).
