---
id: rv64im-liveness-gated-native-outlining
title: "Liveness-Gated Four-Byte Call Outlining of Native RV64IM Instruction Sequences"
role: lead
status: benchmark-ready
licence: CC-BY-4.0
cites: [xu2026outlining, yuan2025outlining]
submissions: [9ed622a4-72be-4805-a59b-469983948fc3, 3375e3b0-152b-4b72-a759-d4b166131acf, c94168b8-0819-4768-9bb2-df976907ed83, dc727805-0d21-4b3f-aa9a-54e4767a7bc4, d9916584-24fa-4605-9904-af085e1603a3, 5db344de-6415-49c4-8fb7-550a337309ad, 660909c8-3006-4ddc-92c1-97e517296dec, dd813227-f58e-4a34-b7cc-6f5ca8f19b38, 34f76a52-2651-4f3f-ae11-f2f0e1e40eeb, 219e7f7e-74e5-4247-8ba1-b7e5d4d23124, bca2e66c-d209-457e-9eb0-f77b9e7ae157, 938354f3-d150-4ad8-a435-0d1fbba0f0df, ae797a6c-be4a-4812-8e15-c35c8e25e292, e783f359-9d68-4931-bbf8-898e0e75cbe2, e33024db-a598-4789-8031-9f52a60c6265, 86d9d374-eda3-4770-96d1-5f5cc1265e31, 9bdfa959-266d-4ce5-95ad-ed984925b2a9, 8dda8cf8-fe28-4eba-9b20-5618ef960a6d, d6e1d4c4-7c81-40c9-9de1-feb3c5737779]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
  - { rel: related, target: concepts/literature-cluster-synthesis.md }
  - { rel: related, target: submissions/9ed622a4.md }
  - { rel: related, target: submissions/3375e3b0.md }
  - { rel: related, target: submissions/c94168b8.md }
  - { rel: related, target: submissions/dc727805.md }
  - { rel: related, target: submissions/d9916584.md }
  - { rel: related, target: submissions/5db344de.md }
  - { rel: related, target: submissions/660909c8.md }
  - { rel: related, target: submissions/dd813227.md }
  - { rel: related, target: submissions/34f76a52.md }
  - { rel: related, target: submissions/219e7f7e.md }
  - { rel: related, target: submissions/bca2e66c.md }
  - { rel: related, target: submissions/938354f3.md }
  - { rel: related, target: submissions/ae797a6c.md }
  - { rel: related, target: submissions/e783f359.md }
  - { rel: related, target: submissions/e33024db.md }
  - { rel: related, target: submissions/86d9d374.md }
  - { rel: related, target: submissions/9bdfa959.md }
  - { rel: related, target: submissions/8dda8cf8.md }
  - { rel: related, target: submissions/d6e1d4c4.md }
  - { rel: related, target: data/unaccepted.json }
---

# Liveness-Gated Four-Byte Call Outlining of Native RV64IM Instruction Sequences

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Literature Cluster Synthesis](../concepts/literature-cluster-synthesis.md) · [Bibliography (`92` sources)](../data/bibliography.json)

- **Lead ID:** `rv64im-liveness-gated-native-outlining`
- **Lead State (`data/leads.json`):** `benchmark-ready`
- **Cited Primary Works (`data/bibliography.json`):** `xu2026outlining`, `yuan2025outlining`
- **Linked Concepts:** [`rv64im-superoptimization-catalog`](../concepts/rv64im-superoptimization-catalog.md), [`harvard-kgvm-sgvm-architecture`](../concepts/harvard-kgvm-sgvm-architecture.md), [`lean4-kernel-replay-hygiene`](../concepts/lean4-kernel-replay-hygiene.md)

## Hypothesis & Historical `S = 2,753 B` Baseline *(Historical Scope Only; Active `#1` Shifted in Edition 044 to `S = 2,741 B` `d6e1d4c4`)*

The expanded link-register and call-distance model in Xu's "Abstract & Target-Aware RISC-V Cost Model Evaluation (93 Embedded Benchmarks)" and Yuan et al. (2025) motivates stackless extraction of repeated native RV64IM sequences. Edition-030 promoted #1 9ed622a4 (A = 24,687 B, -3,627 B vs 627137ff) already deployed stackless millicode outlining inside SgReloc v8 and VfReloc v5; this lead tracks whether remaining liveness-compatible native sequences across keygen, signer, and cold/upfront verifier setup paths (including shorter L = 3..5 cold helpers spending unused upfront verifier cycles while keeping the hot verifier hash loop inline) can yield at least 128 B additional net reduction below the then-active promoted baseline 938354f3 (23,411 B, target <= 23,283 B; historically <= 23,297 B against edition-039 bca2e66c at 23,425 B, <= 23,363 B against edition-038 219e7f7e at 23,491 B, <= 23,369 B against edition-037 34f76a52 at 23,497 B, <= 23,531 B against edition-036 660909c8 at 23,659 B, <= 23,551 B against edition-035 d9916584 at 23,679 B, <= 23,567 B against edition-034 dc727805 at 23,695 B, <= 23,747 B against edition-032 c94168b8 at 23,875 B, and <= 24,559 B against edition-030 9ed622a4 at 24,687 B). Diagnostic note from promoted public submission 3375e3b0-152b-4b72-a759-d4b166131acf (officially accepted and promoted at 23,891 B in edition 032, superseded by c94168b8 at 23,875 B, whose public note reports a data-only signer-disk change with unchanged 3,082w signer and 6,637 B verifier code; submitter-reported diagnostic from 3375e3b0's public note, not an independent local disassembly): residual L = 6..12 straight-line scans on its Signer/Verifier found zero additional profitable helpers, pointing toward shorter L = 3..5 cold helpers and tail-jump sequences as the main residual target.

## Test Protocol

Enumerate identical call-free sequences of 3–20 RV64IM instructions (auditing L = 3..5 cold helpers separately from L >= 6 sequences) in the assembled native keygen, signer, and cold/upfront verifier setup paths, excluding internal control-flow targets, address-sensitive instructions, and the verifier's hot inner hash-compression loop. For each sequence of length L occurring at m disjoint sites, initially estimate ordinary call-return savings as 4 * (m * L - L - m - 1) bytes (so L = 3 requires m >= 3 for positive net savings) and eligible tail-jump savings as 4 * (m * L - L - m) bytes (positive at L = 3, m >= 2). Retain candidates with a common dead link register and valid JAL displacement at every site. Select nonoverlapping candidates by net assembled savings, then repeat discovery after extraction. Measure ordinary call-return and eligible tail-jump variants separately, include loop execution multiplicities in worst-case cycle accounting across signer (< 2^36) and verifier (C <= 200 * S: C <= 548,200 on active S = 2,741 B #1 d6e1d4c4 [0 slack]; historically C <= 549,000 on S = 2,745 B Poplar, C <= 549,200 on S = 2,746 B Linden, C <= 549,400 on S = 2,747 B Birch, C <= 550,600 on S = 2,753 B), and verify that upfront verifier setup outlining stays within the unused verifier cycle headroom.

## Proof & Resource Obligation

Prove extracted-block equivalence over live registers, memory, stack state, program counters, return addresses, and exact execution costs across every outlined keygen, signer, and cold verifier setup region. Establish correct relocation and preservation of every relevant calling convention. The design avoids cold-verify-vm-refuted by keeping verifier execution strictly native RV64IM without introducing a bytecode VM interpreter, and avoids kgvm-keygen-encoder-limits by removing actual native instructions instead of depending on additional compression of the existing guest stream. Require standard-axiom Lean 4.33.1 verification and source size <= 32 MiB.

## Stop Criteria

Terminate candidate extraction when no remaining liveness-compatible sequence yields positive assembled savings. Reject the prototype if net savings in aggregate A fall below 128 B relative to the target baseline (<= 1,252,808 B against active edition-044 S = 2,741 B #1 d6e1d4c4; historically <= 1,176,264 B against S = 2,745 B Poplar 8dda8cf8, <= 1,180,264 B against S = 2,746 B Linden 9bdfa959; historically on S = 2,753 B: <= 23,283 B against edition-040 938354f3, historically <= 23,297 B against edition-039 bca2e66c, <= 23,363 B against edition-038 219e7f7e, <= 23,369 B against edition-037 34f76a52, <= 23,531 B against edition-036 660909c8, <= 23,551 B against edition-035 d9916584, <= 23,567 B against edition-034 dc727805, <= 23,747 B against edition-032 c94168b8, and <= 24,559 B against edition-030 9ed622a4), any accepted helper requires unaccounted stack spills, the signing or keygen resource contract fails, S exceeds 2,741 B (historically 2,745 B / 2,746 B / 2,747 B / 2,753 B), C exceeds 200 * S (548,200 on active S = 2,741 B #1 d6e1d4c4; historically 549,000 on S = 2,745 B / 549,200 on S = 2,746 B / 549,400 on S = 2,747 B / 550,600 on S = 2,753 B), or foundational machine-code equivalence cannot be established.

> **Edition 034 standing note (`2026-12-30T22:44:30Z`):** Active thresholds above are rebased onto promoted `#1` [`dc727805`](../submissions/dc727805.md) (`23,695 B`, submitter-reported `2,436 B` KG [`117w` code + `1,968 B` data] / `14,678 B` SG [`107w` host + `1,200 B` tape + `2,957w` suffix + `1,222 B` disk] / `6,581 B` VF [`1,409w` code + `945 B` disk]); earlier `3375e3b0` / `c94168b8` diagnostics above remain historical pending fresh disassembly on `dc727805`.

> **Edition 035 standing note (`2026-12-31T04:44:36Z`):** Active thresholds above are rebased onto promoted `#1` [`d9916584`](../submissions/d9916584.md) (`23,679 B`, submitter-reported `2,436 B` KG [`117w` code + `1,968 B` data] / `14,662 B` SG [`107w` host + `1,200 B` tape + `2,957w` suffix + `1,206 B` disk] / `6,581 B` VF [`1,409w` code + `945 B` disk]); `d9916584`'s public note reports no repeated sequence of `>= 4` words in either physical image (consistent with `L >= 4` outlining saturation pending independent disassembly or shorter `L = 3` / tail-jump / register-copy reductions).

> **Edition 036 standing note (`2026-12-31T10:43:56Z`):** Active thresholds above are rebased onto promoted `#1` [`660909c8`](../submissions/660909c8.md) (`23,659 B`, submitter-reported `2,436 B` KG / `14,650 B` SG / `6,573 B` VF). Crucially, per `660909c8`'s public note (not independently re-audited locally), its completeness-sheet retune cuts shipped signer cycles from `68.69B` to `39.93B` (freeing `28.8B` cycles and raising the sustainable relocation ratio from `47/44` to `81/44`), reopening cycle-paying signer helper outlining (targeted by validating `34f76a52`, a note-reported `23,497 B` attempt awaiting official verification).

> **Edition 037 standing note (`2026-12-31T16:44:52Z`):** Active thresholds above are rebased onto promoted `#1` [`34f76a52`](../submissions/34f76a52.md) (`23,497 B`, submitter-reported `2,436 B` KG / `14,496 B` SG / `6,565 B` VF). Crucially, per `34f76a52`'s public note (not independently re-audited locally), `34f76a52` already spent `660909c8`'s `81/44` relocation headroom on `8` signer helper calls (`-48 B` net), raising the proven shipped signer cycle bound to `68.18B` (`99.2%` of `2^36`); under the current `81/44` `SgReloc` proof model, further cycle-paying signer helper outlining therefore requires lowering the proven logical signer bound below `36.83B` or targeting zero-overhead / verifier-side outlining.

> **Edition 038 standing note (`2026-12-31T22:44:50Z`):** Active thresholds above are rebased onto promoted `#1` [`219e7f7e`](../submissions/219e7f7e.md) (`23,491 B`, submitter-reported `2,436 B` KG / `14,490 B` SG [`3,025w` + `1,200 B` tape + `1,190 B` disk] / `6,565 B` VF, inheriting `34f76a52`'s `3,025w` signer instructions and `81/44` `SgReloc` proof model unchanged).

> **Edition 039 standing note (`2027-01-01T04:45:03Z`):** Active thresholds above are rebased onto promoted `#1` [`bca2e66c`](../submissions/bca2e66c.md) (`23,425 B`, submitter-reported `2,436 B` KG / `14,444 B` SG [`3,012w` + `1,200 B` tape + `1,196 B` disk] / `6,545 B` VF [`1,400w` + `945 B`], retaining `34f76a52`'s `81/44` `SgReloc` proof model and `~99.2%` signer bound; note also promoted [`849bb9ca`](../submissions/849bb9ca.md)'s `3` shared signer routine calls and validating `ae797a6c`'s routine-tail calls).

> **Edition 040 standing note (`2027-01-01T10:44:33Z`):** Active thresholds above are rebased onto promoted `#1` [`938354f3`](../submissions/938354f3.md) (`23,411 B`, promoted-commit-verified `2,436 B` KG / `14,438 B` SG [`3,012w` + `1,200 B` tape + `1,190 B` disk] / `6,537 B` VF [`1,398w` + `945 B`]; note also validating `ae797a6c` & `e783f359` testing further signer routine sharing).

> **Edition 041 scope shift (`2027-01-01T16:44:40Z`):** On `S = 2,753 B`, [`ae797a6c`](../submissions/ae797a6c.md) promoted at `23,318 B` and [`e783f359`](../submissions/e783f359.md) verified at `23,257 B` (`accepted`, `superseded`), while overall `#1` moved to **`S = 2,747 B`** ([`e33024db`](../submissions/e33024db.md), `Birch`, `A = 1,170,416 B`, `C = 531,484 <= 549,400`, score `184,349,219,824`). The `S = 2,753 B` stop thresholds above are now historical only; active leaderboard improvement requires porting these techniques onto `S = 2,747 B` (`Birch`, where validating `86d9d374` tests `A = 425,664 B`) or `S <= 2,746 B`.

> **Edition 042 update (`2027-01-01T22:44:07Z`):** [`86d9d374`](../submissions/86d9d374.md) compressed `Birch` (`S = 2,747 B`) to `425,664 B`, and overall `#1` moved again to **`S = 2,746 B`** ([`9bdfa959`](../submissions/9bdfa959.md), `Linden`, `A = 1,180,392 B`, `C = 549,200 <= 549,200` [`0` slack], score `184,282,120,936`; validating `8dda8cf8` tests `S = 2,745 B` `Poplar` and `6dff4994` tests `Linden` compression). All historical `S = 2,753 B` byte figures in the body above are historical reference only; active leaderboard improvement requires porting onto `S = 2,746 B` (`Linden`) or `S <= 2,745 B`.

> **Edition 043 update (`2027-01-02T04:44:31Z`):** Promoted `#1` remains [`9bdfa959`](../submissions/9bdfa959.md) (`S = 2,746 B`, `A = 1,180,392 B`, `C = 549,200`, score `184,282,120,936`); prior validating `6dff4994` was cancelled, while `6` active contenders spanning `S = 2,746..2,740 B` (`8dda8cf8`, `755ee87c`, `d6e1d4c4`, `717d5968`, `ee2a8374`, `74fe2107`) are validating (strictly unverified).

> **Edition 044 update (`2027-01-02T10:44:13Z`):** Promoted `#1` jumped to [`d6e1d4c4`](../submissions/d6e1d4c4.md) (`S = 2,741 B`, `A = 1,252,936 B`, `C = 548,200` [`0` slack], score `183,946,649,160`) after intermediate `Poplar` [`8dda8cf8`](../submissions/8dda8cf8.md) (`S = 2,745 B`); active leaderboard scoring requires porting onto `S = 2,741 B` (`d6e1d4c4`) or `S <= 2,740 B`, while `6` new contenders spanning `S = 2,741..2,739 B` (`40111d5f`, `411bb440`, `95d19b12`, `3930d2c7`, `bda2a439`, `7bba77b0`) are validating (strictly unverified).
