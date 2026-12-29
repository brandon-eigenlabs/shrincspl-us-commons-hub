---
id: literature-cluster-synthesis
title: "Expanded SHRINCS+ Literature Cluster Synthesis (92 Grounded Works Across Domains A, B, and C)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [khovratovich2025hypercube, judd2026cuts, drake2025multisignatures, ritter2025shaping, genitrini2021lexicographic, kosolobov2022efficiency, yamamoto2024ans, szewczyk2026redundancy, kudinov2026exact, barbosa2024tight, kumar2026limits, saarinen2024sloth, do2026slhdsa, gabric2026subsets, jonker1987assignment, ferragina2013bitcomplexity, xu2026outlining, yuan2025outlining, ros2005register, li2007ucc, fried2023regalloc, bonny2008efficient, seong2008bitmask, horspool1998tailored, farruggia2019bicriteria, debray2000compaction, kotrajaras2003nibbling, bansal2006peephole, phothilimthana2016scaling, schkufza2013stoke, sasnauskas2017souper, harvey2014butterfly, longa2016ntt, huang2022plantard, zhang2025rvntt, lindner2026forward, sammler2022islaris, gladshtein2024reflection, gonthier2010ssreflect, armstrong2019sail, erbsen2021integration, carneiro2026lean4lean, boving2025bvdecide]
submissions: [9ed622a4-72be-4805-a59b-469983948fc3, 3375e3b0-152b-4b72-a759-d4b166131acf]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: related, target: concepts/bind2codec-bit-layout.md }
  - { rel: related, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: related, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: related, target: concepts/lean4-kernel-replay-hygiene.md }
  - { rel: motivates, target: leads/codew-weight-quotient-trellis.md }
  - { rel: motivates, target: leads/rv64im-liveness-gated-native-outlining.md }
  - { rel: motivates, target: leads/rv64im-ntt-two-stage-redundant-residues.md }
---

# Expanded SHRINCS+ Literature Cluster Synthesis (`edition-030`, `92` Grounded Works)

> **Navigation:** [Home](../README.md) · [Bibliography (`92` sources)](../data/bibliography.json) · [Open Leads (`9`)](../data/leads.json) · [Negative Results](../negatives/README.md)

**Purpose (`edition-030`, captured `2026-12-29T22:44:58Z`).** Compact 3-domain synthesis covering the `43` independently verified additions (`wiki-029` `49 -> 92` total entries across [`data/bibliography.json`](../data/bibliography.json), [`data/bibliography.bib`](../data/bibliography.bib), and [`data/bibliography.csl.json`](../data/bibliography.csl.json); Domain C `5 -> 21`) at **`0` extra `papers/*.md` sprawl** against `rc-store/1`'s `65,536`-byte signed edition statement budget. All entries are grounded against live submissions and `data/negatives.json` (`20` `deployed`, `38` `positive-lead`, `14` `foundational`, `6` `surpassed`, `9` `refuted-negative`, `5` `context-only`). Note: promoted `#1` [`9ed622a4`](../submissions/9ed622a4.md) (`A = 24,687 B`, landed after the initial `wiki-029` grounding pass) already deploys stackless native millicode outlining (`SgReloc` v8 / `VfReloc` v5); see the three linked leads for updated `edition-030` baselines and validating `3375e3b0` public-note diagnostic reports.

## Domain A — Hash-Based Signatures, Combinatorial Unranking & ANS Redundancy (`+14` entries)

| Paper | Mechanism / Bound | Concrete SHRINCS+ Regime | Yukon Contract / Negative-Result Guard | Grounded Status (`triage-ed030`) |
|---|---|---|---|---|
| `khovratovich2025hypercube` | Top Single Layer (TSL) hypercube incomparable encoding (~40 vs 66 avg hashes) | `S <= 2,753 B`, `C <= 550,600` | Must fit inside `verify` RV64IM code budget without blowing `C <= 550,600` or `s2754-impossibility-boundary`. | **`positive-lead`** |
| `judd2026cuts` / `drake2025multisignatures` | Constant-sum Merkle-tree chains (`CUTS+C`) & Target-Sum Winternitz | `S <= 2,753 B` / verifier `C` | Target stateless `LIFETIME = 2^40` / `Q / 2^127` ROM security rather than few-time XMSS; clarifies fixed verifier vs variable signer work. | **`positive-lead`** |
| `ritter2025shaping` / `genitrini2021lexicographic` | Generalized weighted enumerative trellises & factoradic unranking | `CodeW` / `WotsDp` / `SmallCw` | Must handle exact-sum inhomogeneous compositions cleanly on 64-bit RV64IM without large lookup tables; feeds [`codew-weight-quotient-trellis`](../leads/codew-weight-quotient-trellis.md) (validating `3375e3b0`'s public note reports `gcd = 1` across its own `verifyImage` layers). | **`positive-lead`** |
| `kosolobov2022efficiency` / `yamamoto2024ans` / `szewczyk2026redundancy` | Exact streaming rANS redundancy (`Theta(sigma + r)`, Specht ratio) & finite-state normalization | `absorbed-state-64bit-rans` (`Bind2Codec`) | Strictly separate payload entropy from frequency-table overhead (`negatives/mtpacked-rans-net-negative`, `static-rans-split-zx0-crossover`). | **`positive-lead`** |
| `kudinov2026exact` | Exact Lean 4 ROM bit-security accounting (XMSS / SLH-DSA-128s) | `J9Bill` (`<= Q / 2^127`) | Direct proof-engineering reference for Lean 4 ROM bounds; custom BGS-DAG parameters require bespoke adaptation. | **`positive-lead`** |
| `barbosa2024tight` / `kumar2026limits` | EasyCrypt tight SPHINCS+ reduction & asymptotic ROM lower bounds | Security reference | Foundational benchmarks (`foundational`). | **`foundational`** |
| `saarinen2024sloth` / `do2026slhdsa` / `gabric2026subsets` | Hardware SLH-DSA profiling, SM-openPRE proofs, universal-cycle subsets | Context only | Outside RV64IM software contract or high decoder overhead. | **`context-only`** |

## Domain B — Embedded RISC-V Code Compaction, Register Renaming & Bit-Optimal Parsing (`+13` entries)

| Paper | Mechanism / Bound | Concrete SHRINCS+ Regime | Yukon Contract / Negative-Result Guard | Grounded Status (`triage-ed030`) |
|---|---|---|---|---|
| `jonker1987assignment` / `ferragina2013bitcomplexity` | Linear assignment (LAPJV/Hungarian) & bit-optimal backward-DP LZ77 DAG parsing | `KgVm` / `SgVm` bytecode compression | Already deployed on live frontier (`1` Hungarian + `3` backward-DP submission nodes). | **`deployed`** |
| `xu2026outlining` / `yuan2025outlining` | Target-aware RISC-V machine outlining (`±1 MiB` `jal`) & post-link outlining | Native RV64IM `keygen`/`sign`/`verify` (`A`) | Pure 32-bit RV64IM (no 16-bit RVC); `9ed622a4` (`24,687 B`) deployed stackless outlining in `SgReloc` v8 / `VfReloc` v5; feeds [`rv64im-liveness-gated-native-outlining`](../leads/rv64im-liveness-gated-native-outlining.md) for residual `L = 3..5` cold helpers. | **`positive-lead`** |
| `ros2005register` / `li2007ucc` / `fried2023regalloc` | Compressibility-aware & update-conscious post-compilation register renumbering | `KgVm` / `SgVm` guest micro-ops (`A`) | Optimize LZ/Huffman token repetition rather than 16-bit RVC encoding; avoids `kgvm-keygen-encoder-limits` by shrinking guest code itself. | **`positive-lead`** |
| `bonny2008efficient` / `seong2008bitmask` / `horspool1998tailored` | Compressed LUT/Huffman headers, 1/2/4-bit mask patching, type-local constant pools | `KgVm`/`SgVm` startup tape & header bytes | Must strictly beat decoder RV64IM word overhead and `negatives/kgvm-keygen-layout-limits` / `mtpacked-rans-net-negative`. | **`positive-lead`** |
| `farruggia2019bicriteria` | Bicriteria LZ77 DAG minimizing compressed size subject to decode-cycle cap | `SgVm` / `verify` cycle-capped decompression | Models exact `(A, C)` trade-off without violating `C <= 550,600` (`cold-verify-vm-refuted`) or `< 2^36` (`s2754-whole-signer-vm-cycle-nogo`). | **`positive-lead`** |
| `debray2000compaction` | Whole-program cross-jumping, register renaming & procedural abstraction | Compiler compaction baseline | Foundational reference (`foundational`). | **`foundational`** |
| `kotrajaras2003nibbling` | Asymmetric nibble-coded bytecode pairs | Bytecode superoperators | Prior SHRINCS+ superoperator dilution & `kgvm-keygen-encoder-limits` (92-bit gap); kept `context-only`. | **`context-only`** |

## Domain C — Superoptimization, Scalar RV64IM NTT & Verified Binary Execution (`+16` entries, `5 -> 21`)

| Paper | Mechanism / Bound | Concrete SHRINCS+ Regime | Yukon Contract / Negative-Result Guard | Grounded Status (`triage-ed030`) |
|---|---|---|---|---|
| `bansal2006peephole` / `phothilimthana2016scaling` / `schkufza2013stoke` / `sasnauskas2017souper` | Exhaustive peephole, context-aware LENS, MCMC STOKE, and SMT Souper superoptimization | Native RV64IM `SgBootVm`, `KgVm`, `verify`, `sign` (`A`) | Offline search only; every discovered rewrite must still verify in Lean 4.33.1 with standard axioms `[propext, Classical.choice, Quot.sound]` (`0` `Lean.ofReduceBool`). | **`positive-lead`** |
| `harvey2014butterfly` / `longa2016ntt` / `huang2022plantard` / `zhang2025rvntt` | Lazy `[0, 2p)` Shoup/Harvey butterflies, bit-reversal-free DIT/DIF, signed Plantard on scalar RV64IM | Signer/verifier NTT (`C <= 550,600`, `A`) | Restrict strictly to scalar RV64IM (exclude B/V extensions); feeds [`rv64im-ntt-two-stage-redundant-residues`](../leads/rv64im-ntt-two-stage-redundant-residues.md) (validating `3375e3b0`'s public note scopes `69` logical NTT words = `276 B` post-`0x1474` in its own candidate). | **`positive-lead`** |
| `lindner2026forward` / `sammler2022islaris` / `gladshtein2024reflection` | Sound progress structures for binary symbolic execution & Lean 4 small-scale reflection | `shrincs_block`, `SgReloc`, `VfReloc`, `leanchecker` RSS | Directly targets `32 MiB` source cap & `leanchecker` replay time (`negatives/codewmeanthy-last-le-oom-exit139`); must preserve exact RV64IM cycle accounting. | **`positive-lead`** |
| `gonthier2010ssreflect` / `armstrong2019sail` / `erbsen2021integration` / `carneiro2026lean4lean` | SSReflect, Sail RISC-V semantics, Bedrock2 vertical proofs, Lean4Lean kernel model | Formal verification & kernel replay foundation | Foundational metatheory & architecture references (`foundational`). | **`foundational`** |
| `boving2025bvdecide` | Lean 4 `bv_decide` verified bit-blasting | Offline RV64IM equivalence oracle only | Uses `Lean.ofReduceBool`, prohibited in final SHRINCS+ submissions (`context-only`). | **`context-only`** |
